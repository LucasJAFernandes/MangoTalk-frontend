import { z } from "zod";

export const ProfileFormSchema = z.object({
    name: z.string()
        .min(1, "O nome é obrigatório")
        .max(50, "O nome deve ter no máximo 50 caracteres"),
    username: z.string()
        .min(3, "O username deve ter no mínimo 3 caracteres")
        .max(20, "O username deve ter no máximo 20 caracteres")
        .regex(/^[a-zA-Z0-9_]+$/, "Apenas letras, números e underscore")
        .optional(),
    avatarFile: z.instanceof(File).optional(),
    avatarUrl: z.string().url().optional(),
});

export type ProfileFormData = z.infer<typeof ProfileFormSchema>;

export interface ProfileChanges {
    name?: string;
    username?: string;
    avatarFile?: File;
}