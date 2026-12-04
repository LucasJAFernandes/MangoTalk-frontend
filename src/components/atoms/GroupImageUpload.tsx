import { Check, X } from "lucide-react";
import { useRef } from "react";
import { validateFile } from "@/lib/validation/file-validation";
import Image from "next/image";

interface SelectedImage {
  file: File;
  preview: string;
}

interface GroupImageUploadProps {
  selectedImage: SelectedImage | null;
  onImageChange: (file: File) => void;
  onImageRemove: () => void;
}

export function GroupImageUpload({
  selectedImage,
  onImageChange,
  onImageRemove,
}: GroupImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const result = validateFile(file);
      if (result.code !== "OK") {
        alert(result.message);
        e.target.value = "";
        return;
      }
      onImageChange(file);
    }
    e.target.value = "";
  };

  return (
    <>
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="relative flex-shrink-0 w-14 h-14 rounded-full bg-[#f5f2ec] dark:bg-zinc-800 border-2 border-dashed border-[#d4cfc6] dark:border-zinc-600 hover:border-orange-400 transition-colors overflow-hidden group"
        aria-label="Escolher imagem do grupo"
      >
        {selectedImage ? (
          <>
            <Image
              src={selectedImage.preview}
              alt="Imagem do grupo"
              width={56}
              height={56}
              unoptimized
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Check className="w-4 h-4 text-white" />
            </div>
          </>
        ) : (
          <Check className="w-5 h-5 text-[#9a8f80] dark:text-zinc-500 m-auto" />
        )}
      </button>

      {selectedImage && (
        <button
          type="button"
          onClick={onImageRemove}
          className="absolute ml-10 mt-10 w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
          aria-label="Remover imagem"
        >
          <X className="w-2.5 h-2.5" />
        </button>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageChange}
      />
    </>
  );
}
