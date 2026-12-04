import { FormInput } from "@/components/atoms/FormInput";
import { CharCounter } from "../atoms/CharCounter";

export function TextField({
    label,
    value,
    onChange,
    placeholder,
    maxLength,
}: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    placeholder: string;
    maxLength: number;
}) {
    return (
        <div className="mb-5">
            <label className="block dark:text-white text-[12.5px] font-semibold text-[#1C1917] mb-2">
                {label}
            </label>
            <div className="relative">
                <FormInput
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value.slice(0, maxLength))}
                    placeholder={placeholder}
                    className="pr-14"
                />
                <CharCounter
                    current={value.length}
                    max={maxLength}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2"
                />
            </div>
        </div>
    );
}