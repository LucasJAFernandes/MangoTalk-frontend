import { Globe, Lock } from "lucide-react";
import { SelectableOptionCard } from "../molecules/SelectableOptionCard";

const PRIVACY_OPTIONS = [
    {
        isPrivate: false,
        icon: <Globe size={15} />,
        title: "Público",
        description: "Qualquer pessoa pode encontrar e entrar no server",
    },
    {
        isPrivate: true,
        icon: <Lock size={15} />,
        title: "Privado",
        description: "Apenas pessoas com convite podem entrar",
    },
];

export function StepPrivacy({
    privacy,
    setPrivacy,
}: {
    privacy: boolean;
    setPrivacy: (v: boolean) => void;
}) {
    return (
        <>
            <h2 className="text-[20px] dark:text-white font-bold mb-6 text-[#1C1917]">Privacidade e permissões</h2>
            <div className="space-y-3">
                {PRIVACY_OPTIONS.map((option) => (
                    <SelectableOptionCard
                        key={option.isPrivate ? "private" : "public"}
                        active={privacy === option.isPrivate}
                        icon={option.icon}
                        title={option.title}
                        description={option.description}
                        onClick={() => setPrivacy(option.isPrivate)}
                    />
                ))}
            </div>
        </>
    );
}