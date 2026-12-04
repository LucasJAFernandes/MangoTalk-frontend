interface TabsProps<T extends string> {
    value: T;
    onChange: (value: T) => void;
    options: { value: T; label: string }[];
}

export function Tabs<T extends string>({ value, onChange, options }: TabsProps<T>) {
    return (
        <div className="flex rounded-xl dark:bg-zinc-900 bg-gray-100 p-1">
            {options.map((opt) => (
                <button
                    key={opt.value}
                    onClick={() => onChange(opt.value)}
                    className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${value === opt.value
                            ? "bg-white text-gray-900 dark:text-zinc-200 shadow-sm dark:bg-zinc-700"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    );
}