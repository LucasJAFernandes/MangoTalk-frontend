import { cn } from "@/lib/utils";

interface GlowOrbProps {
    from: string;
    to: string;
    size?: "sm" | "md";
    className?: string;
    delay?: "none" | "300" | "500" | "700";
}

const delayClass: Record<string, string> = {
    none: "",
    "300": "delay-300",
    "500": "delay-500",
    "700": "delay-700",
};

export function GlowOrb({ from, to, size = "md", className, delay = "none" }: GlowOrbProps) {
    return (
        <div
            className={cn(
                "absolute rounded-full blur-2xl opacity-50 animate-pulse",
                size === "md" ? "w-32 h-32" : "w-28 h-28",
                `bg-gradient-to-r from-${from} to-${to}`,
                delayClass[delay],
                className
            )}
        />
    );
}