interface GroupNameInputProps {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}

export function GroupNameInput({
  value,
  onChange,
  maxLength = 60,
}: GroupNameInputProps) {
  return (
    <div className="flex-1">
      <label className="text-xs font-medium text-[#6b6257] dark:text-zinc-400 mb-1.5 block">
        Nome do grupo
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        className="w-full px-3 py-2 text-sm rounded-lg border border-[#ede9e0] dark:border-zinc-700 bg-[#f5f2ec] dark:bg-zinc-800 text-[#1a1510] dark:text-white placeholder:text-[#9a8f80] focus:outline-none focus:ring-2 focus:ring-orange-400 transition-shadow"
      />
    </div>
  );
}
