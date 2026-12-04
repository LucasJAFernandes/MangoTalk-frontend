"use server";
import type { LoginValues } from "@/components/organisms/LoginForm";
import { handleAction } from "@/lib/actions/utils";
import {
  register as apiRegister,
  completeRegistration as apiCompleteRegistration,
  forgotPassword as apiForgotPassword,
  resetPassword as apiResetPassword,
  apiValidateToken,
  apiLogout,
} from "@/lib/api/services";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { ActionResult } from "@/lib/actions/utils";
import type { AuthApiResponse } from "@/types/api.types";
import type { User } from "@/contexts/UserContext";

export async function login(values: LoginValues, keepSession: boolean): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${process.env.BACKEND_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const data = (await response.json()) as { access_token?: string; error?: string };
    if (!response.ok || !data.access_token) {
      return { success: false, error: data?.error || "Login failed." };
    }

    const setCookieHeader = response.headers.get("set-cookie");
    const refreshTokenMatch = setCookieHeader?.match(/refresh_token=([^;]+)/);
    const refreshToken = refreshTokenMatch ? refreshTokenMatch[1] : null;

    const cookieStore = await cookies();
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",
    };

    if (refreshToken) {
      cookieStore.set("refresh_token", refreshToken, {
        ...cookieOptions,
        ...(keepSession ? { maxAge: 60 * 60 * 24 * 7 } : {}),
      });
    }
    cookieStore.set("access_token", data.access_token, {
      ...cookieOptions,
      ...(keepSession ? { maxAge: 60 * 15 } : {}),
    });

    return { success: true };
  } catch (error: unknown) {
    if (typeof error === "object" && error !== null && "digest" in error && error.digest === "NEXT_REDIRECT") throw error;
    return { success: false, error: error instanceof Error ? error.message : "Login failed." };
  }
}
export async function register(registerValues: { name: string; username: string; email: string; password: string }): Promise<ActionResult<AuthApiResponse>> {
  return handleAction<AuthApiResponse>(async () => {
    const response = await apiRegister(registerValues) as AuthApiResponse;
    if (response?.status === "success") return response;
    throw new Error("Registration failed.");
  });
}
export async function completeRegistration(data: { token: string }): Promise<ActionResult<AuthApiResponse>> {
  return handleAction<AuthApiResponse>(async () => {
    const response = await apiCompleteRegistration(data) as AuthApiResponse;
    if (response?.status === "success") return response;
    throw new Error("Failed to confirm email.");
  });
}

export async function logout() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refresh_token")?.value;

  await apiLogout(refreshToken);

  cookieStore.delete("access_token");
  cookieStore.delete({ name: "refresh_token", path: "/" });

  redirect("/auth");
}

export async function forgotPassword(email: string): Promise<ActionResult<AuthApiResponse>> {
  return handleAction<AuthApiResponse>(async () => {
    const response = await apiForgotPassword(email) as AuthApiResponse;
    if (response?.message) return response;
    throw new Error("Failed to send password reset email.");
  });
}

export async function resetPassword(data: { token: string; new_password: string }): Promise<ActionResult<AuthApiResponse>> {
  return handleAction<AuthApiResponse>(async () => {
    const response = await apiResetPassword(data) as AuthApiResponse;
    if (response?.message) return response;
    throw new Error("Failed to reset password.");
  });
}

export async function validateToken(): Promise<ActionResult<User>> {
  if (process.env.PREVIEW_MODE === "true") {
    const { previewUser } = await import("@/lib/preview-data");
    return { success: true, data: previewUser };
  }

  return handleAction<User>(async () => {
    const response = await apiValidateToken();
    return response;
  });
}

export async function getEnter() {
  return handleAction(async () => {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get("refresh_token")?.value;
    if (!refreshToken) {
      redirect("/auth");
    }
    return await apiValidateToken();
  });
}
export async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get("access_token")?.value || null;
}