// atoms/Button/Button.tsx
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "gradient";
type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    isLoading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    children?: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
    primary:
        "bg-orange-500 text-white hover:bg-orange-600 shadow-sm disabled:hover:bg-orange-500",
    secondary:
        "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-[#252525] dark:text-gray-300 dark:hover:bg-[#2f2f2f]",
    outline:
        "border border-green-300 text-green-700 hover:bg-green-50 dark:border-green-700 dark:text-green-400 dark:hover:bg-green-900/30",
    ghost:
        "text-gray-500 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-[#252525]",
    danger:
        "bg-red-500 text-white hover:bg-red-600 disabled:hover:bg-red-500",
    gradient:
        "bg-gradient-to-r from-orange-500 to-amber-400 text-white hover:from-orange-600 hover:to-amber-500 shadow-sm",
};

const sizeStyles: Record<ButtonSize, string> = {
    sm: "px-3 py-1.5 text-xs gap-1.5 rounded-lg",
    md: "px-4 py-2.5 text-sm gap-2 rounded-xl",
    lg: "px-5 py-3 text-base gap-2.5 rounded-xl",
    icon: "w-9 h-9 rounded-full justify-center",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ variant = "primary", size = "md", isLoading = false, leftIcon, rightIcon, disabled, className, children, ...props }, ref) => {
    return (
        <button
            ref={ref}
            disabled={disabled || isLoading}
            className={cn(
                "inline-flex items-center font-semibold cursor-pointer transition-colors duration-150",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                variantStyles[variant],
                sizeStyles[size],
                className
            )}
            {...props}
        >
            {isLoading ? (
                <Loader2 className="animate-spin" size={size === "sm" ? 14 : 16} />
            ) : (
                leftIcon
            )}
            {children}
            {!isLoading && rightIcon}
        </button>
    );
}
);

Button.displayName = "Button";