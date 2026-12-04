interface SortSelectProps {
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}

export function SortSelect({ value, options, onChange }: SortSelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="cursor-pointer rounded-[10px] border dark:border-zinc-700 border-[#ede9e0] dark:bg-zinc-800 bg-white px-3 py-[7px] text-[13.5px] font-semibold dark:text-white text-[#4a4030] outline-none"
    >
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
}
