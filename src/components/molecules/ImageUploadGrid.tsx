import { useRef } from "react";
import { ImageThumbnail } from "../atoms/ImageThumbnail";
import { validateFile } from "@/lib/validation/file-validation";
import type { SelectedImage } from "@/types/chat.types";
export function ImageUploadGrid({
    selectedImages,
    selectedImg,
    setSelectedImg,
    onFileChange,
}: {
    selectedImages: SelectedImage[];
    selectedImg: SelectedImage | null;
    setSelectedImg: (img: SelectedImage) => void;
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        const validFiles = files.filter(f => {
            const result = validateFile(f);
            if (result.code !== "OK") {
                alert(result.message);
                return false;
            }
            return true;
        });
        if (validFiles.length > 0) {
            // Passa apenas os ficheiros válidos através de um evento sintético
            const validEvent = {
                target: {
                    files: validFiles as unknown as FileList,
                },
            } as unknown as React.ChangeEvent<HTMLInputElement>;
            onFileChange(validEvent);
        }
        e.target.value = "";
    };

    return (
        <div>
            <label className="block text-[12.5px] dark:text-white font-semibold text-[#1C1917] mb-2.5">
                Imagem do server (limite de 5mb)
            </label>
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleFileChange}
            />
            <div className="flex gap-2.5 items-center flex-wrap">
                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-[58px] h-[58px] rounded-[14px] flex flex-col items-center justify-center gap-1 border-2 border-dashed border-[#E7E2DB] bg-[#F5F2EE] dark:bg-[#2D2D2D] dark:text-white text-[#78716C] cursor-pointer hover:border-[#F97316] transition-colors"
                >
                    <span className="text-[20px] leading-none">+</span>
                    <span className="text-[9px] font-semibold">Personalizar</span>
                </button>
                {selectedImages.length > 0 && (
                    <div className="flex">
                        {selectedImages.map((img, i) => (
                            <ImageThumbnail
                                key={i}
                                image={img}
                                selected={img === selectedImg}
                                onClick={() => setSelectedImg(img)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}