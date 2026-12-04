import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckboxProps {
    checked: boolean;
    onChange: () => void;
    label: string;
}

export function Checkbox({ checked, onChange, label }: CheckboxProps) {
    return (
        <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700 dark:text-zinc-200">
            <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
            <span
                aria-hidden="true"
                className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition peer-focus-visible:ring-2 peer-focus-visible:ring-orange-400 peer-focus-visible:ring-offset-2",
                    checked
                        ? "border-orange-500 bg-orange-500"
                        : "border-gray-300 dark:border-zinc-600 bg-gray-50 dark:bg-zinc-800"
                )}
            >
                {checked && <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />}
            </span>
            {label}
        </label>
    );
}