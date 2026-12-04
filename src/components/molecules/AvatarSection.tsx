import { AvatarUpload } from "@/components/atoms/AvatarUpload";

interface AvatarSectionProps {
    avatarUrl: string | null;
    name: string;
    onAvatarChange: (file: File) => void;
}

export const AvatarSection = ({
    avatarUrl,
    name,
    onAvatarChange,
}: AvatarSectionProps) => {
    return (
        <div className="flex flex-col items-center gap-3">
            <AvatarUpload
                previewUrl={avatarUrl}
                fallbackUrl={avatarUrl || undefined}
                name={name}
                onFileSelect={onAvatarChange}
                size={80}
            />
        </div>
    );
};