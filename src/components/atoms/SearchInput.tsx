interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export const SearchInput = ({ value, onChange, placeholder }: SearchInputProps) => {
    return (
        <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder || "Pesquisar..."}
            className="w-full px-3 py-2 border-b dark:bg-zinc-800 rounded-xl dark:text-white outline-none focus:ring-0"
        />
    );
};