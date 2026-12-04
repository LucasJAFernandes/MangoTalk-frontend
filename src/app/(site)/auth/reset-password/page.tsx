"use client";

import { resetPassword } from "@/app/actions/auth";
import { Button } from "@/components/atoms/Button";
import FormCard from "@/components/organisms/FormCard";
import { FormInput as Input } from "@/components/atoms/FormInput";
import { Label } from "@/components/atoms/Label";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const resetPasswordSchema = z
  .object({
    new_password: z.string().min(8, "Password must be at least 8 characters"),
    confirm_password: z.string().min(8, "Please confirm your password"),
  })
  .refine((d) => d.new_password === d.confirm_password, {
    path: ["confirm_password"],
    message: "Passwords do not match",
  });

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordInner />
    </Suspense>
  );
}

function ResetPasswordInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token") || "";
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { new_password: "", confirm_password: "" },
  });

  const onSubmit = async (values: ResetPasswordValues) => {
    setErrorMsg(null);

    if (!token) {
      setErrorMsg("Invalid or missing reset token. Please request a new password reset link.");
      return;
    }

    try {
      const result = await resetPassword({
        token,
        new_password: values.new_password,
      });

      if (result.success) {
        setSuccess(true);
      } else {
        setErrorMsg(result.error || "Failed to reset password.");
      }
    } catch {
      setErrorMsg("An unexpected error occurred. Please try again.");
    }
  };

  if (!token) {
    return (
      <main className="flex-1 w-full backdrop-blur-sm" data-neural-quiet>
        <div className="mx-auto max-w-7xl px-3 sm:px-6 w-full">
          <div className="grid place-items-center p-6 py-16">
            <FormCard maxWidth="md" showBrand title="Invalid Link">
              <div className="p-6 text-center">
                <p className="text-sm text-muted-foreground">
                  This password reset link is invalid or has expired. Please request a new one.
                </p>
                <Button className="mt-4" onClick={() => router.push("/auth/forgot-password")}>
                  Request New Link
                </Button>
              </div>
            </FormCard>
          </div>
        </div>
      </main>
    );
  }

  if (success) {
    return (
      <main className="flex-1 w-full backdrop-blur-sm" data-neural-quiet>
        <div className="mx-auto max-w-7xl px-3 sm:px-6 w-full">
          <div className="grid place-items-center p-6 py-16">
            <FormCard maxWidth="md" showBrand title="Password Reset">
              <div className="p-6 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                  <svg className="h-6 w-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your password has been reset successfully. You can now sign in with your new password.
                </p>
                <Button className="w-full" onClick={() => router.push("/auth")}>
                  Sign in
                </Button>
              </div>
            </FormCard>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 w-full backdrop-blur-sm" data-neural-quiet>
      <div className="mx-auto max-w-7xl px-3 sm:px-6 w-full">
        <div className="grid place-items-center p-6 py-16">
          <FormCard
            maxWidth="md"
            showBrand
            title="Reset Password"
            description="Enter your new password"
          >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 p-6">
              {errorMsg && (
                <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
                  {errorMsg}
                </div>
              )}
              <div>
                <Label className="mb-1 block">New Password</Label>
                <Input type="password" placeholder="Min. 8 characters" {...form.register("new_password")} />
                {form.formState.errors.new_password && (
                  <p className="mt-1 text-xs text-red-600">{form.formState.errors.new_password.message}</p>
                )}
              </div>
              <div>
                <Label className="mb-1 block">Confirm New Password</Label>
                <Input type="password" placeholder="Repeat your password" {...form.register("confirm_password")} />
                {form.formState.errors.confirm_password && (
                  <p className="mt-1 text-xs text-red-600">{form.formState.errors.confirm_password.message}</p>
                )}
              </div>
              <Button type="submit" disabled={form.formState.isSubmitting} className="w-full">
                {form.formState.isSubmitting ? "Resetting..." : "Reset Password"}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Remember your password?{" "}
                <a href="/auth" className="font-medium text-primary hover:underline">
                  Sign in
                </a>
              </p>
            </form>
          </FormCard>
        </div>
      </div>
    </main>
  );
}
