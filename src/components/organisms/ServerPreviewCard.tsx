import { Globe, Lock } from "lucide-react";
import Image from "next/image";
interface SelectedImage {
    file: File;
    preview: string;
}

export function ServerPreviewCard({
    serverName,
    serverDesc,
    privacy,
    selectedImg,
}: {
    serverName: string;
    serverDesc: string;
    privacy: boolean;
    selectedImg: SelectedImage | null;
}) {
    return (
        <div className="bg-white dark:bg-[#1e1e1e] rounded-2xl shadow-sm overflow-hidden sticky top-8">
            <div className="px-4 py-3.5 border-b border-[#F0EBE4]">
                <p className="text-[11px] dark:text-white font-semibold text-[#78716C] uppercase tracking-widest">
                    Pré-visualização
                </p>
            </div>
            <div
                className="h-[90px] relative flex items-end justify-center"
                style={{
                    background: "linear-gradient(135deg, #FDE8CC 0%, #FDDDB4 50%, #FDD5A0 100%)",
                }}
            >
                <div
                    className="absolute -bottom-8 w-[68px] h-[68px] bg-white border-[3px] border-white shadow-md flex items-center justify-center text-[36px]"
                    style={{ borderRadius: "12px" }}
                >
                    <Image
                        src={
                            selectedImg?.preview ||
                            `https://api.dicebear.com/9.x/shapes/svg?seed=${encodeURIComponent(serverName)}&size=80`
                        }
                        alt={serverName || "Ícone do servidor"}
                        width={68}
                        height={68}
                        unoptimized
                        className="w-full h-full object-cover"
                        style={{ borderRadius: "12px" }}
                    />
                </div>
            </div>

            <div className="px-4 pt-12 pb-5 text-center">
                <p className="text-[17px] dark:text-white font-extrabold text-[#1C1917] mb-1.5">
                    {serverName || "Nome do server"}
                </p>
                <p className="text-[12px] dark:text-white text-[#78716C] mb-3.5 max-h-[50px] p-2 overflow-auto">
                    {serverDesc || "Descrição do server aparecerá aqui..."}
                </p>

                <div className="flex items-center justify-center gap-5 mb-3.5">
                    <div className="flex items-center gap-1.5 dark:text-white text-[12px] text-[#78716C] font-medium">
                        {privacy === false ? <Globe size={14} /> : <Lock size={14} />}
                        {privacy === false ? "Público" : "Privado"}
                    </div>
                </div>
            </div>
        </div>
    );
}