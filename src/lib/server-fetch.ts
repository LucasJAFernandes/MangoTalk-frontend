"use server";
import { cookies } from "next/headers";
import { HttpError } from "./http-error";

interface ServerFetchOptions extends RequestInit {
  timeoutMs?: number;
  retries?: number;
}

const NO_RETRY_STATUSES = [400, 403, 404, 409, 422];

/**
 * Tenta renovar o access_token usando o refresh_token.
 * Devolve o novo access_token em caso de sucesso, ou null em caso de falha.
 * (Antes devolvia boolean; ler o cookie outra vez depois podia não refletir
 * o .set() feito aqui, dependendo do contexto de execução do Next.js.)
 */
export async function tryRefreshToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get("refresh_token")?.value;
    if (!refreshToken) return null;

    const response = await fetch(`${process.env.BACKEND_URL}/auth/refresh`, {
      method: "POST",
      headers: { "x-refresh-token": refreshToken },
    });

    if (!response.ok) return null;

    const data = await response.json();

    (await cookies()).set("access_token", data.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 15,
      path: "/",
    });
    const setCookieHeader = response.headers.get("set-cookie");
    const refreshTokenMatch = setCookieHeader?.match(/refresh_token=([^;]+)/);
    const newRefreshToken = refreshTokenMatch?.[1];
    if (newRefreshToken) {
      (await cookies()).set("refresh_token", newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
      });
    }

    return data.access_token as string;
  } catch {
    return null;
  }
}

export async function serverFetch<T = unknown>(
  url: string,
  options: ServerFetchOptions = {}
): Promise<T> {
  if (!/^https?:\/\//i.test(url)) {
    throw new Error("BACKEND_URL não definido. Defina a URL do backend no ambiente do servidor.");
  }

  const { timeoutMs = 10000, retries = 3, headers: customHeaders, ...rest } = options;

  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  const headers = new Headers(customHeaders);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (!headers.has("Content-Type") && rest.body && !(rest.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const fetchWithTimeout = (url: string, opts: RequestInit) =>
    new Promise<Response>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("Request timed out")), timeoutMs);
      fetch(url, opts)
        .then((res) => {
          clearTimeout(timer);
          resolve(res);
        })
        .catch((err) => {
          clearTimeout(timer);
          reject(err);
        });
    });

  let attempt = 0;
  let refreshed = false;

  while (true) {
    try {
      const response = await fetchWithTimeout(url, { ...rest, headers });

      let data: T | null = null;
      try {
        data = await response.json();
      } catch {
        // resposta sem body JSON (ex: 204), ignora
      }

      if (!response.ok) {
        if (response.status === 401 && !refreshed) {
          const newAccessToken = await tryRefreshToken();
          if (newAccessToken) {
            refreshed = true;
            headers.set("Authorization", `Bearer ${newAccessToken}`);
            continue; // repete o pedido original com o token novo
          }
        }

        const errorData = data as { error?: unknown; message?: unknown } | null;
        const errorMessage =
          (typeof errorData?.error === "string" && errorData.error) ||
          (typeof errorData?.message === "string" && errorData.message) ||
          "Something went wrong";
        throw new HttpError(response.status, errorMessage, data);
      }

      return data as T;
    } catch (err) {
      attempt++;
      const status = err instanceof HttpError ? err.status : null;

      const isNoRetryStatus = status !== null && NO_RETRY_STATUSES.includes(status);
      // Se já tentámos refresh e voltámos a bater em 401, não vale a pena
      // repetir — o problema não é transitório, é falta de sessão válida.
      const isExhaustedAuthRetry = status === 401 && refreshed;

      if (attempt > retries || isNoRetryStatus || isExhaustedAuthRetry) {
        throw err;
      }

      await new Promise((r) => setTimeout(r, 500 * 2 ** (attempt - 1)));
    }
  }
}