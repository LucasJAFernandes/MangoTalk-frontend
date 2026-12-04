"use client";
import { Button } from "@/components/atoms/Button";
import { useAuthStore } from "@/lib/store/auth-store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";

export default function ConfirmEmailPage() {
  const router = useRouter();
  const email = useAuthStore((s) => s.emailToConfirm);

  useEffect(() => {
    if (!email) {
      const id = setTimeout(() => router.replace("/auth?tab=register"), 30);
      return () => clearTimeout(id);
    }
  }, [email, router]);

  const [countdown, setCountdown] = useState(0);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (countdown <= 0) return;
    const interval = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  const handleResend = useCallback(async () => {
    if (!email || countdown > 0) return;
    setStatus("idle");
    setErrorMsg(null);
    setCountdown(30);

    try {
    } catch {
      setStatus("error");
      setErrorMsg("Unexpected error resending email.");
    }
  }, [email, countdown]);

  if (!email) return null;

  return (
    <main className="flex-1 w-full backdrop-blur-sm" data-neural-quiet>
      <div className="mx-auto max-w-7xl px-3 sm:px-6 w-full">
        <div className="grid place-items-center p-6 py-16">
          <div
            title="Check your email"
          >
            <div className="p-6 space-y-5">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>

              <p className="text-center text-sm text-muted-foreground">
                We sent an email to <span className="font-medium text-foreground">{email}</span>.
                Click the link in the email to set your password and activate your account.
              </p>

              {status === "success" && (
                <div className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-400 text-center">
                  Email resent successfully!
                </div>
              )}

              {status === "error" && (
                <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400 text-center">
                  {errorMsg}
                </div>
              )}

              <Button
                onClick={handleResend}
                disabled={countdown > 0}
                variant="outline"
                className="w-full"
              >
                {countdown > 0
                  ? `Resend email (${countdown}s)`
                  : "Resend invitation email"}
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                Already have an account?{" "}
                <Link href="/auth" className="font-medium text-primary hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
