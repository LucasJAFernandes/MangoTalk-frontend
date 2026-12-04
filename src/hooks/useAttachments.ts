import { useState, useCallback } from "react";
import { SelectedImage } from "@/types/chat.types";
import { validateFile } from "@/lib/validation/file-validation";

export const useAttachments = (maxItems: number = 5) => {
    const [selectedImages, setSelectedImages] = useState<SelectedImage[]>([]);

    const addImages = useCallback((files: File[]) => {
        const validFiles = files
            .filter(f => f.type.startsWith("image/"))
            .filter(f => {
                const result = validateFile(f);
                if (result.code !== "OK") {
                    console.warn(result.message);
                    return false;
                }
                return true;
            })
            .slice(0, maxItems - selectedImages.length)
            .map(file => ({ file, preview: URL.createObjectURL(file) }));

        setSelectedImages(prev => [...prev, ...validFiles]);
    }, [selectedImages.length, maxItems]);

    const removeImage = useCallback((index: number) => {
        setSelectedImages(prev => {
            URL.revokeObjectURL(prev[index].preview);
            return prev.filter((_, i) => i !== index);
        });
    }, []);

    const clearImages = useCallback(() => {
        selectedImages.forEach(img => URL.revokeObjectURL(img.preview));
        setSelectedImages([]);
    }, [selectedImages]);

    return {
        selectedImages,
        addImages,
        removeImage,
        clearImages,
        hasImages: selectedImages.length > 0,
        count: selectedImages.length,
    };
};