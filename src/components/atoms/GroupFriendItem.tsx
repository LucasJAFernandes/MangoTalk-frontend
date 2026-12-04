import Image from "next/image";

interface GroupFriendItemProps {
  name: string;
  avatarUrl: string | null;
  isSelected: boolean;
  onClick: () => void;
}

export function GroupFriendItem({
  name,
  avatarUrl,
  isSelected,
  onClick,
}: GroupFriendItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors ${isSelected
          ? "bg-orange-50 dark:bg-orange-500/10 ring-1 ring-orange-300 dark:ring-orange-500/40"
          : "hover:bg-[#f5f2ec] dark:hover:bg-zinc-800"
        }`}
    >
      <Image
        src={
          avatarUrl ??
          `https://ui-avatars.com/api/?name=${encodeURIComponent(
            name
          )}&size=40`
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
      {isSelected && (
        <span className="w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
          <svg
            className="w-2.5 h-2.5 text-white"
            fill="none"
            viewBox="0 0 12 12"
          >
            <path
              d="M2 6l3 3 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </button>
  );
}
