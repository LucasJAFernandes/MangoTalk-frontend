import { Button } from "@/components/atoms/Button";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface NavItemProps {
    label: string;
    icon: ReactNode;
    active: boolean;
    onClick: () => void;
}

export function NavItem({ label, icon, active, onClick }: NavItemProps) {
    return (
        <Button
            variant="ghost"
            onClick={onClick}
            className={cn(
                "w-full justify-start rounded-xl",
                active
                    ? "bg-orange-50 text-orange-500 dark:bg-[#252525] dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-[#252525]"
                    : "dark:text-gray-400 text-gray-500"
            )}
            leftIcon={<span className={active ? "text-orange-500" : ""}>{icon}</span>}
        >
            {label}
        </Button>
    );
}