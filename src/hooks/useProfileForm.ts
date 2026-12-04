import { startTransition, useState, useEffect, useCallback } from "react";
import { ProfileChanges } from "@/schemas/user.schema";

interface UseProfileFormProps {
    initialName: string;
    initialUsername: string;
    initialAvatarUrl: string | null;
    onSave: (changes: ProfileChanges) => Promise<void>;
    onSuccess?: () => void;
}

export const useProfileForm = ({
    initialName,
    initialUsername,
    initialAvatarUrl,
    onSave,
    onSuccess,
}: UseProfileFormProps) => {
    const [name, setName] = useState(initialName);
    const [username, setUsername] = useState(initialUsername);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(initialAvatarUrl);
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    // Reset form quando os dados iniciais mudam
    useEffect(() => {
        startTransition(() => {
            setName(initialName);
            setUsername(initialUsername);
            setAvatarPreview(initialAvatarUrl);
            setAvatarFile(null);
            setError(null);
            setSuccess(false);
        });
    }, [initialName, initialUsername, initialAvatarUrl]);

    const handleAvatarChange = useCallback((file: File) => {
        setAvatarFile(file);
        setAvatarPreview(URL.createObjectURL(file));
    }, []);

    const handleSave = useCallback(async () => {
        // Validação
        if (!name.trim()) {
            setError("O nome não pode estar vazio.");
            return;
        }

        // Detectar alterações
        const changes: ProfileChanges = {};
        if (name.trim() !== initialName) changes.name = name.trim();
        if (username.trim() !== initialUsername) changes.username = username.trim();
        if (avatarFile) changes.avatarFile = avatarFile;

        // Sem alterações
        if (Object.keys(changes).length === 0) {
            onSuccess?.();
            return;
        }

        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            await onSave(changes);
            setSuccess(true);
            onSuccess?.();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao atualizar perfil");
        } finally {
            setLoading(false);
        }
    }, [name, username, avatarFile, initialName, initialUsername, onSave, onSuccess]);

    const resetForm = useCallback(() => {
        setName(initialName);
        setUsername(initialUsername);
        setAvatarPreview(initialAvatarUrl);
        setAvatarFile(null);
        setError(null);
        setSuccess(false);
    }, [initialName, initialUsername, initialAvatarUrl]);

    return {
        // State
        name,
        username,
        avatarPreview,
        loading,
        error,
        success,
        hasChanges: name !== initialName || username !== initialUsername || !!avatarFile,

        // Setters
        setName,
        setUsername,
        handleAvatarChange,

        // Actions
        handleSave,
        resetForm,
    };
};