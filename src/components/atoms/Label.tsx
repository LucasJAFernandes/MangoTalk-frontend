import { forwardRef, LabelHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
    required?: boolean;
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
    ({ className, required, children, ...props }, ref) => {
        return (
            <label
                ref={ref}
                className={cn(
                    "text-sm font-medium text-gray-700 dark:text-gray-100",
                    className
                )}
                {...props}
            >
                {children}
                {required && <span className="text-red-500 ml-0.5">*</span>}
            </label>
        );
    }
);

Label.displayName = "Label";