import { NextRequest, NextResponse } from "next/server";

const ACCESS_TOKEN_MAX_AGE = 60 * 15; // 15 minutos
const REFRESH_TOKEN_MAX_AGE = 60 * 60 * 24 * 7; // 7 dias

const protectedRoutes = ["/dashboard"];
const authRoutes = [
  "/auth",
  "/auth/login",
  "/auth/register",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/auth/complete-registration",
  "/auth/verify-email",
];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (process.env.PREVIEW_MODE === "true") {
    return NextResponse.next();
  }

  const accessToken = req.cookies.get("access_token")?.value;
  const refreshToken = req.cookies.get("refresh_token")?.value;
  const isAuthenticated = !!accessToken || !!refreshToken;

  // Redireciona utilizador autenticado longe das páginas de auth
  if (authRoutes.includes(pathname) && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Protege rotas de dashboard
  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    if (!isAuthenticated) {
      const loginUrl = new URL("/auth", req.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }

    if (accessToken) {
      return NextResponse.next();
    }

    // Sem access_token mas tem refresh_token — tenta renovar
    try {
      const refreshResponse = await fetch(
        `${process.env.BACKEND_URL}/auth/refresh`,
        {
          method: "POST",
          headers: { "x-refresh-token": refreshToken || "" },
        }
      );

      if (!refreshResponse.ok) {
        const redirectRes = NextResponse.redirect(new URL("/auth", req.url));
        redirectRes.cookies.delete("access_token");
        redirectRes.cookies.delete("refresh_token");
        return redirectRes;
      }

      const data = await refreshResponse.json();
      const newAccessToken: string | undefined = data?.access_token;

      if (!newAccessToken) {
        return NextResponse.redirect(new URL("/auth", req.url));
      }

      const forwardedHeaders = new Headers(req.headers);
      forwardedHeaders.set("authorization", `Bearer ${newAccessToken}`);

      const response = NextResponse.next({
        request: { headers: forwardedHeaders },
      });
      response.cookies.set("access_token", newAccessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: ACCESS_TOKEN_MAX_AGE,
        path: "/",
      });

      const setCookieHeader = refreshResponse.headers.get("set-cookie");
      const refreshMatch = setCookieHeader?.match(/refresh_token=([^;]+)/);
      if (refreshMatch?.[1]) {
        response.cookies.set("refresh_token", refreshMatch[1], {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: REFRESH_TOKEN_MAX_AGE,
          path: "/",
        });
      }

      return response;
    } catch {
      return NextResponse.redirect(new URL("/auth", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/auth/:path*"],
};