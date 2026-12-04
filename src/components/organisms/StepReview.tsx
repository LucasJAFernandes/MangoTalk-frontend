import { SelectedImage } from "@/types/chat.types";
import Image from "next/image";


export function StepReview({
    serverName,
    serverDesc,
    storageType,
    privacy,
    selectedImages,
    selectedImage,
}: {
    serverName: string;
    serverDesc: string;
    storageType: "cloud" | "local";
    privacy: boolean;
    selectedImages: SelectedImage[];
    selectedImage: SelectedImage | null;
}) {
    const fields = [
        { label: "Nome", value: serverName || "Não definido" },
        { label: "Descrição", value: serverDesc || "Não definida" },
        { label: "Armazenamento", value: storageType === "cloud" ? "☁️ Cloud" : "📱 Local" },
        { label: "Privacidade", value: !privacy ? "🌍 Público" : "🔒 Privado" },
    ];

    return (
        <>
            <h2 className="text-[20px] dark:text-white font-bold mb-6 text-[#1C1917]">Revisão</h2>
            <div className="space-y-4">
                {fields.map(({ label, value }) => (
                    <div className="bg-[#F5F2EE] dark:bg-zinc-900 rounded-xl p-4" key={label}>
                        <p className="text-[11px] dark:text-white font-semibold text-[#78716C] uppercase mb-2">{label}</p>
                        <p className="text-[14px] dark:text-white font-medium text-[#1C1917]">{value}</p>
                    </div>
                ))}
                {selectedImages.length > 0 && (
                    <div className="bg-[#F5F2EE] dark:bg-zinc-900 rounded-xl p-4">
                        <p className="text-[11px] dark:text-white font-semibold text-[#78716C] uppercase mb-2">
                            Imagem do server
                        </p>
                        <div className="flex gap-2">
                            <Image
                                src={selectedImage?.preview ?? selectedImages[0].preview}
                                alt=""
                                width={48}
                                height={48}
                                unoptimized
                                className="w-12 h-12 rounded-lg object-cover"
                            />
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}