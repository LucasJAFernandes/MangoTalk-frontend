import { ReactNode } from "react";

interface ControlButtonProps {
    onClick: () => void;
    icon: ReactNode;
    label: string;
    active?: boolean;
    variant?: "default" | "danger";
    size?: "sm" | "md";
}

export const ControlButton = ({
    onClick,
    icon,
    label,
    active = true,
    variant = "default",
    size = "md",
}: ControlButtonProps) => {
    const sizeClass = size === "sm" ? "w-8 h-8" : "w-11 h-11";
    const variantClass = variant === "danger"
        ? "bg-red-500/20 text-red-500 hover:bg-red-500/30"
        : "hover:bg-black/5 dark:hover:bg-white/5";

    return (
        <button
            onClick={onClick}
            aria-label={label}
            aria-pressed={active}
            className={`${sizeClass} rounded-full flex items-center justify-center ${variantClass} ${active ? "bg-black/10 dark:bg-white/10" : ""}`}
        >
            {icon}
        </button>
    );
};