// organisms/LoginForm/LoginForm.tsx
"use client";

import { login } from "@/app/actions/auth";
import { FormInput } from "@/components/atoms/FormInput";
import { Label } from "@/components/atoms/Label";
import { Checkbox } from "@/components/atoms/Checkbox";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRateLimit } from "@/lib/security/rate-limit";
import { getSafeRedirectPath } from "@/lib/safe-redirect";

const loginSchema = z.object({
    email: z.string().email("Valid email is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginValues = z.infer<typeof loginSchema>;

interface LoginFormProps {
    onSwitchToRegister: () => void;
}

export function LoginForm({ onSwitchToRegister }: LoginFormProps) {
    const router = useRouter();
    const [keepSession, setKeepSession] = useState(true);
    const [loginError, setLoginError] = useState<string | null>(null);
    const rateLimit = useRateLimit("login");

    const form = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: "", password: "" },
    });

    const getNextPath = () =>
        getSafeRedirectPath(new URLSearchParams(window.location.search).get("next"));

    const onSubmit = async (values: LoginValues) => {
        if (rateLimit.isLimited()) {
            setLoginError(`Muitas tentativas. Tente novamente em breve (máx. ${rateLimit.maxAttempts} por minuto).`);
            return;
        }

        setLoginError(null);
        try {
            const result = await login(values, keepSession);
            if (result.success) {
                rateLimit.reset();
                router.push(getNextPath());
            } else {
                rateLimit.recordAttempt();
                setLoginError(result.error || "Login failed. Please try again.");
            }
        } catch (err: unknown) {
            if (typeof err === "object" && err !== null && "digest" in err && err.digest === "NEXT_REDIRECT") return;
            rateLimit.recordAttempt();
            setLoginError(err instanceof Error ? err.message : "Login failed.");
        }
    };

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 px-8 py-6">
            {loginError && (
                <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
                    {loginError}
                </div>
            )}

            <div>
                <Label htmlFor="login-email" className="mb-1 block">Email ou nome de utilizador</Label>
                <FormInput
                    id="login-email"
                    placeholder="Email ou nome de utilizador"
                    autoComplete="username"
                    aria-invalid={Boolean(form.formState.errors.email)}
                    aria-describedby={form.formState.errors.email ? "login-email-error" : undefined}
                    {...form.register("email")}
                />
                {form.formState.errors.email && (
                    <p id="login-email-error" className="mt-1 text-xs text-red-600">{form.formState.errors.email.message}</p>
                )}
            </div>

            <div>
                <Label htmlFor="login-password" className="mb-1 block">Palavra-passe</Label>
                <FormInput
                    id="login-password"
                    type="password"
                    placeholder="A tua palavra-passe"
                    autoComplete="current-password"
                    aria-invalid={Boolean(form.formState.errors.password)}
                    aria-describedby={form.formState.errors.password ? "login-password-error" : undefined}
                    {...form.register("password")}
                />
                {form.formState.errors.password && (
                    <p id="login-password-error" className="mt-1 text-xs text-red-600">{form.formState.errors.password.message}</p>
                )}
            </div>

            <div className="flex items-center justify-between">
                <Checkbox
                    checked={keepSession}
                    onChange={() => setKeepSession((v) => !v)}
                    label="Manter sessão iniciada"
                />
                <a href="/auth/forgot-password" className="text-sm font-medium text-orange-500 hover:underline">
                    Esqueci-me da palavra-passe
                </a>
            </div>

            <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="w-full rounded-xl bg-orange-500 py-3 text-[15px] font-semibold text-white transition hover:bg-orange-600 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {form.formState.isSubmitting ? "A entrar..." : "Entrar"}
            </button>

            <p className="text-center text-sm text-gray-500">
                Ainda não tens conta?{" "}
                <button type="button" onClick={onSwitchToRegister} className="font-semibold text-orange-500 hover:underline">
                    Criar conta
                </button>
            </p>
        </form>
    );
}