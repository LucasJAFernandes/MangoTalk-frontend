import { ChevronRight } from "lucide-react";
import UserImage from "@/components/atoms/UserImage";
import { ServerMember } from "@/types/dashboard.types";

interface RoomListItemProps {
    room: ServerMember;
    onClick: () => void;
}

export function RoomListItem({ room, onClick }: RoomListItemProps) {
    return (
        <button
            onClick={onClick}
            className="w-full relative border border-gray-200 dark:border-zinc-800 flex items-center cursor-pointer gap-3 p-2.5 rounded-xl group"
        > 
            <div className="mt-0.5 w-7 h-7 relative rounded-full flex items-center justify-center flex-shrink-0 bg-green-100 text-green-600 dark:bg-zinc-800 dark:text-green-400">
            <UserImage
                url={room.icon_url || `https://api.dicebear.com/9.x/shapes/svg?seed=${encodeURIComponent(room.name)}&size=40`}
                name={room.name}
                className="w-7 h-7 rounded-full"
            />
            </div>
            <div className="flex-1 text-left min-w-0">
                <p className="text-sm font-semibold truncate">{room.name}</p>
                <p className="text-xs truncate dark:text-gray-400 text-gray-500">{room.description}</p>
            </div>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity dark:text-gray-400 text-gray-500">
                <ChevronRight size={16} />
            </span>
        </button>
    );
}