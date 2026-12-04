// organisms/AuthHero/AuthHero.tsx
import { FeatureItem } from "@/components/molecules/FeatureItem";
import { LockIcon, User2 } from "lucide-react";

const features = [
    {
        icon: <LockIcon />,
        title: "Privacidade em primeiro lugar",
        description: "As tuas mensagens são encriptadas de ponta a ponta.",
    },
    {
        icon: <User2 />,
        title: "Código aberto para todos",
        description: "Vem visitar o GitHub para maior transparência.",
    },
];

export function AuthHero() {
    return (
        <div className="w-full overflow-hidden">
            <h1 className="mb-3 text-5xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-zinc-200 xl:text-6xl">
                Conversas privadas, <span className="text-orange-500">sem limites.</span>
            </h1>
            <p className="mb-10 max-w-sm text-[15px] dark:text-zinc-300 leading-relaxed text-gray-500">
                Mangotalk é uma plataforma de comunicação segura, moderna e focada na privacidade.
                Tu tens o controlo.
            </p>
            <div className="flex flex-col gap-5">
                {features.map((f, i) => (
                    <FeatureItem key={i} icon={f.icon} title={f.title} description={f.description} />
                ))}
            </div>
        </div>
    );
}