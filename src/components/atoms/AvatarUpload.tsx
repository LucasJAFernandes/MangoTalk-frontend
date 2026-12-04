import { useRef } from "react";
import Image from "next/image";
import { validateFile } from "@/lib/validation/file-validation";

interface AvatarUploadProps {
    previewUrl: string | null;
    fallbackUrl?: string;
    name?: string;
    onFileSelect: (file: File) => void;
    size?: number;
}

export const AvatarUpload = ({
    previewUrl,
    fallbackUrl,
    name = "Avatar",
    onFileSelect,
    size = 80,
}: AvatarUploadProps) => {
    const fileRef = useRef<HTMLInputElement>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const result = validateFile(file);
            if (result.code !== "OK") {
                alert(result.message);
                e.target.value = "";
                return;
            }
            onFileSelect(file);
        }
        e.target.value = "";
    };

    return (
        <div className="flex flex-col items-center gap-3">
            <div className="relative group">
                {previewUrl ? (
                    <Image
                        src={previewUrl}
                        alt={name}
                        width={size}
                        height={size}
                        unoptimized
                        className={`w-${size / 4} h-${size / 4} rounded-full object-cover ring-2 ring-orange-400`}
                    />
                ) : (
                    <div className={`w-${size / 4} h-${size / 4} rounded-full ring-2 ring-orange-400 overflow-hidden`}>
                        <Image
                            src={fallbackUrl || `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(name)}`}
                            alt={name}
                            width={size}
                            height={size}
                            unoptimized
                            className="w-full h-full object-cover grayscale opacity-60"
                        />
                    </div>
                )}
                <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                    <svg
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="w-5 h-5 text-white"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
                        <circle cx="12" cy="13" r="3" />
                    </svg>
                </button>
            </div>
            <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="text-xs text-orange-500 hover:text-orange-600 font-medium transition-colors"
            >
                Alterar foto
            </button>
            <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleChange}
            />
        </div>
    );
};