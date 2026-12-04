import { ReactNode } from "react";

interface ActionButtonProps {
    onClick: () => void;
    children: ReactNode;
    label?: string;
    className?: string;
}

export const ActionButton = ({
    onClick,
    children,
    label,
    className = ""
}: ActionButtonProps) => {
    return (
        <button
            onClick={onClick}
            className={`w-8 h-8 flex items-center justify-center text-[#9a8f80] hover:text-orange-500 transition-colors ${className}`}
            aria-label={label}
        >
            {children}
        </button>
    );
};