"use client";

import { Button } from "@/components/atoms/Button";
import { FormInput as Input } from "@/components/atoms/FormInput";
import { Label } from "@/components/atoms/Label";
import { completeRegistration } from "@/app/actions/auth";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

export default function CompleteRegistrationPage() {
  return (
    <Suspense fallback={null}>
      <CompleteRegistrationInner />
    </Suspense>
  );
}

function CompleteRegistrationInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token") || "";
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [tokenExpired, setTokenExpired] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async () => {
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const result = await completeRegistration({ token });
      if (result.success) {
        setSuccess(true);
      } else {
        const message = result.error;
        if (/token|expired|invalid/i.test(message)) setTokenExpired(true);
        else setErrorMsg(message);
      }
    } catch {
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!token || tokenExpired) return <ExpiredTokenView />;

  if (success) {
    return (
      <main className="flex-1 w-full backdrop-blur-sm" data-neural-quiet>
        <div className="mx-auto max-w-7xl px-3 sm:px-6 w-full">
          <div className="grid place-items-center p-6 py-16">
            <div className="w-full max-w-md p-6 text-center">
              <h1 className="text-2xl font-bold text-foreground">Registration complete</h1>
              <p className="mt-3 text-sm text-muted-foreground">Your account is ready. You can now sign in.</p>
              <Button className="mt-6 w-full" onClick={() => router.push("/auth")}>Sign in</Button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 w-full backdrop-blur-sm" data-neural-quiet>
      <div className="mx-auto max-w-7xl px-3 sm:px-6 w-full">
        <div className="grid place-items-center p-6 py-16">
          <div className="w-full max-w-md p-6 text-center" title="Complete Registration">
            <h1 className="text-2xl font-bold text-foreground">Complete registration</h1>
            <p className="mt-3 text-sm text-muted-foreground">Confirm the registration associated with this link.</p>
            {errorMsg && (
              <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
                {errorMsg}
              </div>
            )}
            <Button type="button" onClick={onSubmit} disabled={submitting} className="mt-6 w-full">
              {submitting ? "Completing registration..." : "Complete registration"}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Already have an account?{" "}
              <a href="/auth" className="font-medium text-primary hover:underline">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

function ExpiredTokenView() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [resendSuccess] = useState(false);
  const [resendError, setResendError] = useState<string | null>(null);
  const [alreadyActive, setAlreadyActive] = useState(false);

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSending(true);
    setResendError(null);
    setAlreadyActive(false);

    setResendError("Resending invitations is not available. Please contact support.");
    setSending(false);
  };

  return (
    <main className="flex-1 w-full backdrop-blur-sm" data-neural-quiet>
      <div className="mx-auto max-w-7xl px-3 sm:px-6 w-full">
        <div className="grid place-items-center p-6 py-16">
          <div className="w-full max-w-md">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground">
                {alreadyActive ? "Account Already Active" : "Link Expired"}
              </h1>
              <p className="text-sm text-muted-foreground mt-2">
                {alreadyActive ? "This account is already active." : "The link you used to access this page has expired."}
              </p>
            </div>
            <div className="p-6 space-y-4">
              {alreadyActive ? (
                <div className="text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                    <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    This account is already active. You can sign in directly.
                  </p>
                  <Button className="w-full" onClick={() => router.push("/auth")}>
                    Sign in
                  </Button>
                </div>
              ) : resendSuccess ? (
                <div className="text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                    <svg className="h-6 w-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    A new invitation has been sent to <strong>{email}</strong>. Please check your email and use the new link to complete your registration.
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground text-center">
                    This registration link is invalid or has expired. Enter your email below to receive a new invitation link.
                  </p>
                  {resendError && (
                    <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
                      {resendError}
                    </div>
                  )}
                  <form onSubmit={handleResend} className="space-y-4">
                    <div>
                      <Label className="mb-1 block">Email</Label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" disabled={sending || !email.trim()} className="w-full">
                      {sending ? "Sending..." : "Resend Invitation"}
                    </Button>
                  </form>
                </>
              )}
              {!alreadyActive && (
                <div className="text-center">
                  <Button variant="ghost" onClick={() => router.push("/auth")} className="text-sm">
                    Back to Login
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
