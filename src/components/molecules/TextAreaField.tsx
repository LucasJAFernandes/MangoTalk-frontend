import { FormTextarea } from "@/components/atoms/FormTextarea";
import { CharCounter } from "../atoms/CharCounter";

export function TextAreaField({
    label,
    value,
    onChange,
    placeholder,
    maxLength,
    rows = 3,
}: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    placeholder: string;
    maxLength: number;
    rows?: number;
}) {
    return (
        <div className="mb-5">
            <label className="block dark:text-white text-[12.5px] font-semibold text-[#1C1917] mb-2">
                {label}
            </label>
            <div className="relative">
                <FormTextarea
                    value={value}
                    onChange={(e) => onChange(e.target.value.slice(0, maxLength))}
                    placeholder={placeholder}
                    rows={rows}
                    className="pb-7"
                />
                <CharCounter current={value.length} max={maxLength} className="absolute right-3.5 bottom-3" />
            </div>
        </div>
    );
}