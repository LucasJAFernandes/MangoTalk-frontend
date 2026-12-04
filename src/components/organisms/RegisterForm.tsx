// organisms/RegisterForm/RegisterForm.tsx
"use client";

import { register as registerUser } from "@/app/actions/auth";
import { FormInput } from "@/components/atoms/FormInput";
import { useAuthStore } from "@/lib/store/auth-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRateLimit } from "@/lib/security/rate-limit";

const registerSchema = z.object({
    name: z.string().min(5, "Name must be at least 5 characters"),
    username: z.string().min(5, "Username must be at least 5 characters"),
    email: z.string().email("Valid email is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

export type RegisterValues = z.infer<typeof registerSchema>;

interface RegisterFormProps {
    onSwitchToLogin: () => void;
}

export function RegisterForm({ onSwitchToLogin }: RegisterFormProps) {
    const router = useRouter();
    const [registerError, setRegisterError] = useState<string | null>(null);
    const rateLimit = useRateLimit("register");

    const form = useForm<RegisterValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: { name: "", email: "", password: "", username: "" },
    });

    const onSubmit = async (values: RegisterValues) => {
        if (rateLimit.isLimited()) {
            setRegisterError(`Muitas tentativas. Tente novamente em breve (máx. ${rateLimit.maxAttempts} por minuto).`);
            return;
        }

        setRegisterError(null);
        try {
            const result = await registerUser(values);
            if (result.success) {
                rateLimit.reset();
                useAuthStore.getState().setEmailToConfirm(values.email);
                router.push("/auth/confirm-email");
            } else {
                rateLimit.recordAttempt();
                setRegisterError(result.error || "Registration failed. Please try again.");
            }
        } catch (err: unknown) {
            if (typeof err === "object" && err !== null && "digest" in err && err.digest === "NEXT_REDIRECT") return;
            rateLimit.recordAttempt();
            setRegisterError(err instanceof Error ? err.message : "Registration failed.");
        }
    };

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 px-8 py-6">
            {registerError && (
                <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
                    {registerError}
                </div>
            )}

            <div>
                <FormInput placeholder="O teu nome" autoComplete="name" {...form.register("name")} />
                {form.formState.errors.name && (
                    <p className="mt-1 text-xs text-red-600">{form.formState.errors.name.message}</p>
                )}
            </div>

            <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-100">Nome de utilizador</label>
                <div className="relative flex items-center">
                    <span className="pointer-events-none absolute left-3 text-sm font-semibold text-gray-400">@</span>
                    <input
                        type="text"
                        placeholder="nome_de_utilizador"
                        autoComplete="username"
                        {...form.register("username")}
                        className="w-full dark:bg-zinc-800 dark:text-white rounded-xl border dark:border-zinc-800 border-gray-200 bg-gray-50 py-2.5 pl-7 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
                    />
                </div>
                {form.formState.errors.username && (
                    <p className="mt-1 text-xs text-red-600">{form.formState.errors.username.message}</p>
                )}
            </div>

            <div>
                <FormInput type="email" placeholder="o_teu@email.com" autoComplete="email" {...form.register("email")} />
                {form.formState.errors.email && (
                    <p className="mt-1 text-xs text-red-600">{form.formState.errors.email.message}</p>
                )}
            </div>

            <div>
                <FormInput
                    type="password"
                    placeholder="Cria uma palavra-passe"
                    autoComplete="new-password"
                    {...form.register("password")}
                />
                {form.formState.errors.password && (
                    <p className="mt-1 text-xs text-red-600">{form.formState.errors.password.message}</p>
                )}
            </div>

            <p className="text-center text-xs leading-relaxed text-gray-400">
                Vais receber um email para confirmares o registo e definires a tua palavra-passe.
            </p>

            <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="w-full rounded-xl bg-orange-500 py-3 text-[15px] font-semibold text-white transition hover:bg-orange-600 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {form.formState.isSubmitting ? "A criar..." : "Criar conta"}
            </button>

            <p className="text-center text-sm text-gray-500">
                Já tens conta?{" "}
                <button type="button" onClick={onSwitchToLogin} className="font-semibold text-orange-500 hover:underline">
                    Entrar
                </button>
            </p>
        </form>
    );
}