import UserImage  from "@/components/atoms/UserImage";
import { cn } from "@/lib/utils";

interface Friend {
    id: string;
    name: string;
    avatar_url?: string;
}

interface FriendTileProps {
    friend: Friend;
    onClick: () => void;
}

export function FriendTile({ friend, onClick }: FriendTileProps) {
    return (
        <button
            onClick={onClick}
            className="flex cursor-pointer flex-col items-center gap-2 p-4 h-22 rounded-xl transition-colors group dark:bg-[#262626] dark:hover:bg-[#2e2e2e] bg-gray-50 hover:bg-gray-100"
        >
            <div className="relative w-9 h-9 flex-shrink-0 group-hover:scale-110 transition-transform">
                <UserImage
                    url={friend.avatar_url || `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(friend.name)}`}
                    name={friend.name}
                    className="w-7 h-7 rounded-full"
                />
                <span
                    className={cn(
                        "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-[#262626]",
                        "bg-green-500"
                    )}
                />
            </div>
            <span className="w-full text-xs font-medium text-center leading-tight truncate dark:text-gray-400 text-gray-500">
                {friend.name}
            </span>
        </button>
    );
}