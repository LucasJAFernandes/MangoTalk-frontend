interface FilterTabButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export function FilterTabButton({ label, active, onClick }: FilterTabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`rounded-[10px] px-4 py-[7px] text-[13.5px] font-semibold transition-all duration-200 ${
        active
          ? "bg-orange-500 text-white shadow-[0_2px_10px_rgba(249,115,22,0.25)]"
          : "text-[#7a6f60] dark:text-white dark:hover:bg-[#3a3a3a] hover:bg-[#faf7f2] hover:text-[#1a1510]"
      }`}
    >
      {label}
    </button>
  );
}
