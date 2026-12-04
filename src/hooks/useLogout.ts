import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { logout as logoutAction } from "@/app/actions/auth";

export const useLogout = () => {
    const router = useRouter();

    const logout = useCallback(async () => {
        try {
            await logoutAction();
            router.push("/login");
        } catch (error) {
            console.error("Erro ao terminar sessão:", error);
            throw error;
        }
    }, [router]);

    return { logout };
};