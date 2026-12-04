// organisms/AuthCard/AuthCard.tsx
"use client";

import { Tabs } from "@/components/molecules/Tabs";
import { LoginForm } from "@/components/organisms/LoginForm";
import { RegisterForm } from "@/components/organisms/RegisterForm";

interface AuthCardProps {
    tab: "login" | "register";
    onTabChange: (tab: "login" | "register") => void;
}

export function AuthCard({ tab, onTabChange }: AuthCardProps) {
    return (
        <div className="w-full overflow-hidden rounded-2xl bg-white dark:bg-[#1e1e1e] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.06),0_10px_40px_-8px_rgba(0,0,0,0.12)]">
            <div className="px-8 pt-8 text-center">
                {tab === "login" ? (
                    <>
                        <p className="text-xl font-bold text-gray-900 dark:text-white">Bem-vindo de volta 👋</p>
                        <p className="mt-1 text-sm text-gray-500">Entra na tua conta para continuares</p>
                    </>
                ) : (
                    <>
                        <p className="text-xl font-bold text-gray-900 dark:text-white">Criar conta</p>
                        <p className="mt-1 text-sm text-gray-500">Junta-te à Mangotalk hoje</p>
                    </>
                )}
            </div>

            <div className="mx-8 mt-6">
                <Tabs
                    value={tab}
                    onChange={onTabChange}
                    options={[
                        { value: "login", label: "Entrar" },
                        { value: "register", label: "Registar" },
                    ]}
                />
            </div>

            {tab === "login" ? (
                <LoginForm onSwitchToRegister={() => onTabChange("register")} />
            ) : (
                <RegisterForm onSwitchToLogin={() => onTabChange("login")} />
            )}
        </div>
    );
}