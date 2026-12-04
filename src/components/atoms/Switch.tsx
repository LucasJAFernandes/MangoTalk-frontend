import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    size?: "sm" | "md";
}

const sizeStyles = {
    sm: {
        track: "w-10 h-5.5",
        thumb: "w-4 h-4",
        translate: "translate-x-4.5",
    },
    md: {
        track: "w-14 h-7",
        thumb: "w-6 h-6",
        translate: "translate-x-7",
    },
};

// eslint-disable-next-line react/display-name
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
    ({ checked, onCheckedChange, size = "md", disabled, className, ...props }, ref) => {
        const styles = sizeStyles[size];

        return (
            <button
                type="button"
                role="switch"
                aria-checked={checked}
                disabled={disabled}
                onClick={() => onCheckedChange(!checked)}
                className={cn(
                    "relative rounded-full transition-colors duration-300 shrink-0",
                    "disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
                    styles.track,
                    checked ? "bg-orange-500" : "bg-gray-300 dark:bg-zinc-700",
                    className
                )}
            >
                <span
                    className={cn(
                        "absolute top-[2px] left-[2px] bg-white rounded-full shadow-md transition-transform duration-300",
                        styles.thumb,
                        checked ? styles.translate : "translate-x-0"
                    )}
                />
                <input
                    ref={ref}
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onCheckedChange(e.target.checked)}
                    disabled={disabled}
                    className="sr-only"
                    {...props}
                />
            </button>
        );
    }
);
