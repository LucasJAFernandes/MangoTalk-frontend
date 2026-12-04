import { Cloud, Server } from "lucide-react";
import { SelectableOptionCard } from "../molecules/SelectableOptionCard";

const STORAGE_OPTIONS = [
    {
        type: "cloud" as const,
        icon: <Cloud size={15} />,
        title: "Cloud",
        description: "Mensagens guardadas na nuvem - acede em qualquer dispositivo",
    },
    {
        type: "local" as const,
        icon: <Server size={15} />,
        title: "Local",
        description: "Mensagens guardadas apenas neste dispositivo (em breve, ainda não disponível)",
    },
];

export function StepStorageType({
    storageType,
    setStorageType,
}: {
    storageType: "cloud" | "local";
    setStorageType: (v: "cloud" | "local") => void;
}) {
    return (
        <>
            <h2 className="text-[20px] dark:text-white font-bold mb-6 text-[#1C1917]">Tipo de armazenamento</h2>
            <div className="space-y-3">
                {STORAGE_OPTIONS.map((option) => (
                    <SelectableOptionCard
                        key={option.type}
                        active={storageType === option.type}
                        icon={option.icon}
                        title={option.title}
                        description={option.description}
                        onClick={() => setStorageType(option.type)}
                    />
                ))}
            </div>
        </>
    );
}