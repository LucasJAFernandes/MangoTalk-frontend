import { Member } from "@/types/server.types";
import { SectionHeader } from "@/components/atoms/SectionHeader";

interface MembersSectionProps {
  members: Member[];
  onViewAll?: () => void;
}

export function MembersSection({ members, onViewAll }: MembersSectionProps) {
  return (
    <>
      <div className="px-3 pt-3 pb-2 flex-1">
        <SectionHeader title="Membros" count={members.length} />
      </div>
      <div className="px-3 pb-4">
         <button
      onClick={onViewAll}
      className="flex items-center justify-between w-full px-3 py-2.5 rounded-[10px] bg-[#f5f2ec] dark:bg-zinc-700/30 hover:bg-[#ede9e0] dark:hover:bg-zinc-700/60 transition-colors text-[12.5px] font-semibold text-[#4a4030] dark:text-zinc-300"
    >
      Ver todos os membros
      <span>→</span>
    </button>
      </div>
    </>
  );
}
