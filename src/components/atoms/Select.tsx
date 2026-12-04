interface SelectOption {
    label: string;
    value: string;
}

interface SelectProps {
    value: string;
    options: SelectOption[];
    onChange: (value: string) => void;
}

export function Select({ value, options, onChange }: SelectProps) {
    return (
        <select
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="w-full min-w-0 max-w-full cursor-pointer rounded-[10px] border border-[#ede9e0] bg-white px-3 py-2 text-[13px] font-medium text-[#1a1510] outline-none dark:border-zinc-600 dark:bg-zinc-800 dark:text-white sm:w-auto sm:min-w-40"
        >
            {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
    );
}