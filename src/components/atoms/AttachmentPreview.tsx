import { X } from "lucide-react";
import Image from "next/image";

interface AttachmentPreviewProps {
    src: string;
    alt?: string;
    onRemove: () => void;
    type?: 'image' | 'gif';
}

export const AttachmentPreview = ({ src, alt = "", onRemove }: AttachmentPreviewProps) => {
    return (
        <div className="relative group w-16 h-16 rounded-lg overflow-hidden border border-[#ede9e0] dark:border-zinc-600">
            <Image src={src} alt={alt} width={64} height={64} unoptimized className="w-full h-full object-cover" />
            <button
                onClick={onRemove}
                className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remover anexo"
            >
                <X size={9} />
            </button>
        </div>
    );
};