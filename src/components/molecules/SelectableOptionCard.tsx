import { ReactNode } from "react";
import { RadioDot } from "../atoms/RadioDot";

export function SelectableOptionCard({
    active,
    icon,
    title,
    description,
    onClick,
}: {
    active: boolean;
    icon: ReactNode;
    title: string;
    description: string;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                active ? "border-[#F97316] dark:bg-zinc-900 bg-[#FFF7ED]" : "border-[#E7E2DB] hover:border-[#F97316]"
            }`}
        >
            <div className="flex items-center gap-3">
                <RadioDot active={active} />
                <div>
                    <p className="font-bold text-white text-[#1C1917] flex items-center gap-1.5">
                        {icon}
                        {title}
                    </p>
                    <p className="text-[12px] text-[#78716C]">{description}</p>
                </div>
            </div>
        </button>
    );
}