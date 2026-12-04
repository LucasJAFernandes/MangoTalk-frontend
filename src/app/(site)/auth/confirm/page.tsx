
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { completeRegistration } from "@/app/actions/auth";

type Status = "loading" | "success" | "error";

export default function ConfirmEmailPage() {
    return (
        <Suspense fallback={<LoadingPage />}>
            <ConfirmEmailContent />
        </Suspense>
    );
}

function ConfirmEmailContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const token = searchParams.get("token");

    const [status, setStatus] = useState<Status>(token ? "loading" : "error");
    const [errorMessage, setErrorMessage] = useState(
        token ? "" : "Missing confirmation token."
    );

    useEffect(() => {
        if (!token) {
            return;
        }

        let cancelled = false;

        (async () => {
            try {
                const result = await completeRegistration({ token });

                if (cancelled) return;

                if (result.success) {
                    setStatus("success");
                } else {
                    setStatus("error");
                    setErrorMessage(
                        result.error || "Could not confirm your email."
                    );
                }
            } catch {
                if (cancelled) return;

                setStatus("error");
                setErrorMessage("An unexpected error occurred.");
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [token]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
            <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-8 text-center shadow-sm">

                {status === "loading" && (
                    <>
                        <Spinner />
                        <h1 className="mt-4 text-lg font-semibold text-neutral-900">
                            Confirming your email
                        </h1>
                        <p className="mt-1 text-sm text-neutral-500">
                            This will only take a moment.
                        </p>
                    </>
                )}

                {status === "success" && (
                    <>
                        <CheckIcon />
                        <h1 className="mt-4 text-lg font-semibold text-neutral-900">
                            Email confirmed
                        </h1>
                        <p className="mt-1 text-sm text-neutral-500">
                            Your account is ready to use.
                        </p>
                        <button
                            onClick={() => router.push("/auth")}
                            className="mt-6 w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
                        >
                            Go to login
                        </button>
                    </>
                )}

                {status === "error" && (
                    <>
                        <ErrorIcon />
                        <h1 className="mt-4 text-lg font-semibold text-neutral-900">
                            Confirmation failed
                        </h1>
                        <p className="mt-1 text-sm text-neutral-500">
                            {errorMessage}
                        </p>
                        <Link
                            href="/auth"
                            className="mt-6 inline-block w-full rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
                        >
                            Back to login
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
}

function LoadingPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-neutral-50">
            <Spinner />
        </div>
    );
}

function Spinner() {
    return (
        <svg
            className="mx-auto h-10 w-10 animate-spin text-neutral-400"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
            />
            <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
        </svg>
    );
}

function CheckIcon() {
    return (
        <svg
            className="mx-auto h-10 w-10 text-emerald-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
        >
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12.5l2.5 2.5L16 9" />
        </svg>
    );
}

function ErrorIcon() {
    return (
        <svg
            className="mx-auto h-10 w-10 text-red-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
        >
            <circle cx="12" cy="12" r="10" />
            <path d="M15 9l-6 6M9 9l6 6" />
        </svg>
    );
}
