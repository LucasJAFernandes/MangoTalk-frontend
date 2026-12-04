import { TextField } from "../molecules/TextField";
import { TextAreaField } from "../molecules/TextAreaField";
import { ImageUploadGrid } from "../molecules/ImageUploadGrid";
import { SelectedImage } from "@/types/chat.types";

export function StepBasicInfo({
    serverName,
    setServerName,
    serverDesc,
    setServerDesc,
    selectedImg,
    setSelectedImg,
    selectedImages,
    onFileChange,
}: {
    serverName: string;
    setServerName: (v: string) => void;
    serverDesc: string;
    setServerDesc: (v: string) => void;
    selectedImg: SelectedImage | null;
    setSelectedImg: (img: SelectedImage) => void;
    selectedImages: SelectedImage[];
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
    return (
        <>
            <h2 className="text-[20px] dark:text-white font-bold mb-6 text-[#1C1917]">Informações básicas</h2>
            <TextField
                label="Nome do server"
                value={serverName}
                onChange={setServerName}
                placeholder="Ex: Equipa de Projeto"
                maxLength={30}
            />
            <TextAreaField
                label="Descrição (opcional)"
                value={serverDesc}
                onChange={setServerDesc}
                placeholder="Resume um pouco sobre o teu server..."
                maxLength={120}
            />
            <ImageUploadGrid
                selectedImages={selectedImages}
                selectedImg={selectedImg}
                setSelectedImg={setSelectedImg}
                onFileChange={onFileChange}
            />
        </>
    );
}