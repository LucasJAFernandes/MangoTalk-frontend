import { Plus } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  count?: number;
  onAddClick?: () => void;
}

export function SectionHeader({ title, count, onAddClick }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-2" onClick={onAddClick}>
      <span className="text-[10.5px] font-bold uppercase tracking-[0.7px] text-[#7a6f60] dark:text-zinc-500">
        {title} {count !== undefined && `— ${count}`}
      </span>
      {onAddClick && (
        <button className="text-[#9a8f80] hover:text-orange-500 transition-colors">
          <Plus size={13} />
        </button>
      )}
    </div>
  );
}
