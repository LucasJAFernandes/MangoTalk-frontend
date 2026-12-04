// 📁 src/components/organisms/ModalUser/index.tsx
"use client";

import { Button } from "@/components/atoms/Button";
import {
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/atoms/Dialog";
import { Mail, Pencil, User } from "lucide-react";
import { useUser } from "@/contexts/UserContext";
import { UserInfoItem } from "@/components/atoms/UserInfo";
import UserImage from "../atoms/UserImage";

interface ModalUserProps {
    setModal: (value: boolean) => void;
    open: boolean;
    onEditClick: () => void;
}

export const ModalUser = ({ setModal, onEditClick }: ModalUserProps) => {
    const user = useUser();

    const name = user?.name ?? "Utilizador";
    const username = user?.username ?? null;
    const email = user?.email ?? null;

    return (
        <DialogContent className="sm:max-w-sm p-0 overflow-hidden rounded-2xl border border-[#ede9e0] dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl">
            <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#ede9e0] dark:border-zinc-800">
                <DialogTitle className="text-base font-semibold text-[#1a1510] dark:text-white">
                    O meu perfil
                </DialogTitle>
            </DialogHeader>

            <div className="px-6 py-6 space-y-6">
                <div className="flex flex-col items-center gap-3">
                    <div className="relative h-24 w-24 overflow-hidden rounded-full">
                        <UserImage url={user?.avatar_url ?? undefined} name={name} className="h-full w-full rounded-full object-cover" />
                    </div>
                    <div className="text-center">
                        <p className="text-base font-bold text-[#1a1510] dark:text-white">
                            {name}
                        </p>
                    </div>
                </div>

                {/* Informações do utilizador */}
                <div className="space-y-3">
                    {username && (
                        <UserInfoItem
                            icon={<User />}
                            label="Username"
                            value={`@${username}`}
                        />
                    )}

                    {email && (
                        <UserInfoItem
                            icon={<Mail />}
                            label="Email"
                            value={email}
                        />
                    )}
                </div>
            </div>

            {/* Ações */}
            <div className="px-6 pb-6 flex gap-2">
                <Button
                    variant="secondary"
                    onClick={() => setModal(false)}
                    className="flex-1"
                >
                    Fechar
                </Button>
                <Button
                    onClick={() => {
                        setModal(false);
                        onEditClick();
                    }}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white gap-2"
                >
                    <Pencil className="w-3.5 h-3.5" />
                    Editar perfil
                </Button>
            </div>
        </DialogContent>
    );
};

export default ModalUser;