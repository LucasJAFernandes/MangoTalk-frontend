// atoms/FormInput/FormInput.tsx
import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
    ({ className, error, ...props }, ref) => {
        return (
            <input
                ref={ref}
                className={cn(
                    "w-full rounded-xl border bg-gray-50 dark:bg-zinc-800 dark:text-white py-2.5 px-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100 dark:border-zinc-800 border-gray-200",
                    error && "border-red-400 focus:border-red-400 focus:ring-red-100",
                    className
                )}
                {...props}
            />
        );
    }
);

FormInput.displayName = "FormInput";