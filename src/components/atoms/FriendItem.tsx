import Image from "next/image";

interface FriendItemProps {
  name: string;
  avatarUrl: string | null;
  isSelected: boolean;
  onClick: () => void;
}

export function FriendItem({
  name,
  avatarUrl,
  isSelected,
  onClick,
}: FriendItemProps) {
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
    </button>
  );
}
