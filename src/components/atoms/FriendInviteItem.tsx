import { Check } from "lucide-react";
import Image from "next/image";

interface FriendInviteItemProps {
  name: string;
  avatarUrl: string | null;
  isSelected: boolean;
  onClick: () => void;
}

export function FriendInviteItem({
  name,
  avatarUrl,
  isSelected,
  onClick,
}: FriendInviteItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors hover:bg-[#f5f2ec] dark:hover:bg-zinc-800 ${isSelected ? "bg-[#f5f2ec] dark:bg-zinc-800" : ""
        }`}
    >
      <Image
        src={
          avatarUrl ??
          `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(
            name
          )}`
        }
        alt={name}
        width={32}
        height={32}
        unoptimized
        className="w-8 h-8 rounded-full object-cover flex-shrink-0"
      />
      <span className="text-sm font-medium text-[#1a1510] dark:text-white flex-1 truncate">
        {name}
      </span>
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${isSelected
            ? "bg-orange-500 border-orange-500"
            : "border-[#c9c0b0] dark:border-zinc-600"
          }`}
      >
        {isSelected && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </div>
    </button>
  );
}
