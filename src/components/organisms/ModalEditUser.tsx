"use client";

import { Button } from "@/components/atoms/Button";
import { Loader2 } from "lucide-react";
import { patchUserAction } from "@/app/actions/user";
import { useUpdateUser, useUser } from "@/contexts/UserContext";
import { AvatarSection } from "@/components/molecules/AvatarSection";
import { ProfileForm } from "@/components/molecules/ProfileForm";
import { useProfileForm } from "@/hooks/useProfileForm";
import { useEffect } from "react";
import { DialogContent, DialogHeader, DialogTitle } from "../atoms/Dialog";

interface ModalEditUserProps {
    setModal: (value: boolean) => void;
    open: boolean;
}

export const ModalEditUser = ({ setModal, open }: ModalEditUserProps) => {
    const user = useUser();
    const updateUser = useUpdateUser();

    const {
        name,
        username,
        avatarPreview,
        loading,
        error,
        success,
        setName,
        setUsername,
        handleAvatarChange,
        handleSave,
        resetForm,
    } = useProfileForm({
        initialName: user?.name ?? "",
        initialUsername: user?.username ?? "",
        initialAvatarUrl: user?.avatar_url ?? null,
        onSave: async (changes) => {
            const response = await patchUserAction(changes);
            if (response.success) {
                updateUser?.(response.data);
            } else {
                throw new Error(response.error);
            }
        },
        onSuccess: () => {
            setTimeout(() => setModal(false), 1500);
        },
    });
    useEffect(() => {
        if (open) {
            resetForm();
        }
    }, [open, resetForm]);

    return (
        <DialogContent className="sm:max-w-sm p-0 overflow-hidden rounded-2xl border border-[#ede9e0] dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl">
            <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#ede9e0] dark:border-zinc-800">
                <DialogTitle className="text-base font-semibold text-[#1a1510] dark:text-white">
                    Editar perfil
                </DialogTitle>
            </DialogHeader>

            <div className="px-6 py-5 space-y-5">
                <AvatarSection
                    avatarUrl={avatarPreview}
                    name={name}
                    onAvatarChange={handleAvatarChange}
                />

                <ProfileForm
                    name={name}
                    username={username}
                    error={error ?? undefined}
                    success={success}
                    onNameChange={setName}
                    onUsernameChange={setUsername}
                />
            </div>

            <div className="px-6 pb-6 flex gap-2">
                <Button
                    variant="secondary"
                    onClick={() => setModal(false)}
                    disabled={loading}
                    className="flex-1"
                >
                    Cancelar
                </Button>
                <Button
                    onClick={handleSave}
                    disabled={loading || !name.trim()}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white disabled:opacity-40"
                >
                    {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                        "Guardar"
                    )}
                </Button>
            </div>
        </DialogContent>
    );
};

export default ModalEditUser;