import { Search } from "lucide-react";

interface SearchGroupInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchGroupInput({
  value,
  onChange,
  placeholder = "Pesquisar amigos…",
}: SearchGroupInputProps) {
  return (
    <div>
      <label className="text-xs font-medium text-[#6b6257] dark:text-zinc-400 mb-1.5 block">
        Adicionar participantes
      </label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9a8f80]" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-[#ede9e0] dark:border-zinc-700 bg-[#f5f2ec] dark:bg-zinc-800 text-[#1a1510] dark:text-white placeholder:text-[#9a8f80] focus:outline-none focus:ring-2 focus:ring-orange-400 transition-shadow"
        />
      </div>
    </div>
  );
}
