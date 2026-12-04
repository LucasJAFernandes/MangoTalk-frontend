"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { HttpError } from "@/lib/http-error";

export type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string; status?: number };

export async function handleAction<T>(fn: () => Promise<unknown>, revalidatePathUrl?: string): Promise<ActionResult<T>> {
  try {
    const result = await fn();
    if (revalidatePathUrl) revalidatePath(revalidatePathUrl);
    return { success: true, data: result as T };
  } catch (error: unknown) {
    if (typeof error === "object" && error !== null && "digest" in error && error.digest === "NEXT_REDIRECT") {
      throw error;
    }
    if (error instanceof HttpError) {
      if (error.status === 401) {
        redirect("/auth");
      }

      return { success: false, error: error.message, status: error.status };
    }

    console.error("Action error (generic):", error);
    return { success: false, error: error instanceof Error ? error.message : "Something went wrong" };
  }
}