"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense } from "react";
import { Button } from "@/components/atoms/Button";
import { FormInput as Input } from "@/components/atoms/FormInput";
import { Label } from "@/components/atoms/Label";
import FormCard from "@/components/organisms/FormCard";
import { Spinner } from "@/components/atoms/Spinner";
import { completeRegistration } from "@/app/actions/auth";

type VerifyStatus = "idle" | "loading" | "success" | "invalid" | "expired" | "alreadyVerified" | "error";
type ResendStatus = "idle" | "loading" | "sent" | "alreadyVerified" | "error";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("access_token") || "";

  const [status, setStatus] = useState<VerifyStatus>("idle");
  const [resendOpen, setResendOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [resendStatus, setResendStatus] = useState<ResendStatus>("idle");

  const handleVerify = async () => {
    if (!token) {
      setStatus("invalid");
      return;
    }
    setStatus("loading");
    try {
      const result = await completeRegistration({ token });

      if (result.success) {
        setStatus("success");
        setTimeout(() => router.push("/login"), 3000);
      } else {
        const err = (result.error || "").toLowerCase();
        if (err.includes("invalid") || err.includes("token")) {
          setStatus("invalid");
        } else if (err.includes("expired")) {
          setStatus("expired");
        } else if (err.includes("already")) {
          setStatus("alreadyVerified");
        } else {
          setStatus("error");
        }
      }
    } catch {
      setStatus("error");
    }
  };

  const handleResend = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    setResendStatus("loading");
    try {
      /*const res = await fetch(resendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data: { success?: boolean; error?: string } = await res
        .json()
        .catch(() => ({}));

      if (data.success) {
        setResendStatus("sent");
      } else if (data.error === "ALREADY_VERIFIED") {
        setResendStatus("alreadyVerified");
      } else {
        setResendStatus("error");
      }*/
    } catch {
      setResendStatus("error");
    }
  };

  return (
    <main className="flex-1 w-full backdrop-blur-sm" data-neural-quiet>
      <div className="mx-auto max-w-7xl px-3 sm:px-6 w-full">
        <div className="grid min-h-dvh place-items-center p-6">
          <FormCard
            maxWidth="lg"
            showBrand
            title="Email verification"
            description="Confirm your email to activate your account."
            footer={
              <>
                <Button variant="gradient" onClick={handleVerify} disabled={status === "loading" || status === "success"}>
                  {status === "loading" ? "Verifying…" : "Confirm now"}
                </Button>
                <div className="text-xs text-muted-foreground">
                  {token ? "Token found in link." : "No token in link."}
                </div>
              </>
            }
          >
            <div className="space-y-6">

              {status === "loading" && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground" aria-live="polite" aria-busy="true">
                  <Spinner className="h-4 w-4" />
                  <span>Verifying your email…</span>
                </div>
              )}

              {status === "success" && (
                <div
                  className="rounded-md border border-green-200/60 bg-green-50 dark:bg-emerald-950/30 p-3 text-sm text-green-700 dark:text-emerald-300"
                  role="status"
                  aria-live="polite"
                >
                  Email confirmed successfully! Redirecting…
                </div>
              )}

              {status === "invalid" && (
                <div
                  className="rounded-md border border-red-200/60 bg-red-50 dark:bg-red-950/30 p-3 text-sm text-red-700 dark:text-red-300"
                  role="alert"
                  aria-live="assertive"
                >
                  Invalid or missing token.
                </div>
              )}

              {status === "expired" && (
                <div className="space-y-4" aria-live="polite">
                  <div className="rounded-md border border-amber-200/60 bg-amber-50 dark:bg-amber-950/30 p-3 text-sm text-amber-700 dark:text-amber-300">
                    The verification link has expired. Would you like us to send you a new one?
                  </div>
                  {!resendOpen ? (
                    <Button variant="outline" onClick={() => setResendOpen(true)}>
                      Resend verification link
                    </Button>
                  ) : (
                    <form onSubmit={handleResend} className="space-y-4">
                      <Label className="mb-1 block" htmlFor="email">Email</Label>
                      <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-10" />
                      <div className="flex items-center gap-2">
                        <Button type="submit" disabled={resendStatus === "loading"}>
                          {resendStatus === "loading" ? "Sending…" : "Send new link"}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => {
                            setResendOpen(false);
                            setResendStatus("idle");
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                      {resendStatus === "sent" && (
                        <div className="rounded-md border border-green-200/60 bg-green-50 dark:bg-emerald-950/30 p-3 text-sm text-green-700 dark:text-emerald-300" role="status">
                          📨 A new link has been sent to your email.
                        </div>
                      )}
                      {resendStatus === "alreadyVerified" && (
                        <div className="rounded-md border border-green-200/60 bg-green-50 dark:bg-emerald-950/30 p-3 text-sm text-green-700 dark:text-emerald-300" role="status">
                          This email has already been confirmed. You can log in normally.
                        </div>
                      )}
                      {resendStatus === "error" && (
                        <div className="rounded-md border border-red-200/60 bg-red-50 dark:bg-red-950/30 p-3 text-sm text-red-700 dark:text-red-300" role="alert">
                          An error occurred while resending. Please try again.
                        </div>
                      )}
                    </form>
                  )}
                </div>
              )}

              {status === "alreadyVerified" && (
                <div
                  className="rounded-md border border-green-200/60 bg-green-50 dark:bg-emerald-950/30 p-3 text-sm text-green-700 dark:text-emerald-300"
                  role="status"
                  aria-live="polite"
                >
                  This email has already been confirmed. You can log in normally.
                </div>
              )}

              {status === "error" && (
                <div
                  className="rounded-md border border-red-200/60 bg-red-50 dark:bg-red-950/30 p-3 text-sm text-red-700 dark:text-red-300"
                  role="alert"
                >
                  An unexpected error occurred. Please try again.
                </div>
              )}

            </div>
          </FormCard>
        </div>
      </div>
    </main>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={
      <main className="flex-1 w-full backdrop-blur-sm" data-neural-quiet>
        <div className="mx-auto max-w-7xl px-3 sm:px-6 w-full">
          <div className="grid min-h-dvh place-items-center p-6">
            <div className="flex items-center gap-2">
              <Spinner className="h-6 w-6" />
              <span>Loading...</span>
            </div>
          </div>
        </div>
      </main>
    }>
      <VerifyEmailContent />
    </Suspense>
  );
}