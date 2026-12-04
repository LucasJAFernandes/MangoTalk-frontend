import { Search } from "lucide-react";

interface SearchFriendInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchFriendInput({
  value,
  onChange,
  placeholder = "Pesquisar amigos...",
}: SearchFriendInputProps) {
  return (
    <div className="relative gap-3 px-3 py-2">
      <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9a8f80]" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-[#ede9e0] dark:border-zinc-700 bg-[#f5f2ec] dark:bg-zinc-800 text-[#1a1510] dark:text-white placeholder:text-[#9a8f80] focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
    </div>
  );
}
