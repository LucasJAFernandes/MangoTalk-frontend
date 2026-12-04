import { FilterTabButton } from "@/components/atoms/FilterTabButton";
import { SortSelect } from "@/components/atoms/SortSelect";

interface RoomFilterBarProps {
  tabs: readonly string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  sortValue: string;
  sortOptions: readonly string[];
  onSortChange: (value: string) => void;
}

export function RoomFilterBar({
  tabs,
  activeTab,
  onTabChange,
  sortValue,
  sortOptions,
  onSortChange,
}: RoomFilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex w-fit gap-1 dark:bg-[#1e1e1e] rounded-[14px] border border-[#ede9e0] dark:border-zinc-700 bg-white p-[5px]">
        {tabs.map((tab) => (
          <FilterTabButton
            key={tab}
            label={tab}
            active={activeTab === tab}
            onClick={() => onTabChange(tab)}
          />
        ))}
      </div>

      <SortSelect value={sortValue} options={sortOptions} onChange={onSortChange} />
    </div>
  );
}
