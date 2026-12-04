import { List } from "lucide-react";
import UserImage from "../atoms/UserImage";

interface UserProfileProps {
    avatar_url: string | undefined;
    name: string | undefined;
    status?: 'online' | 'offline' | 'away';
    onActionClick?: () => void;
}

export const UserSideProfile = ({ avatar_url, name, status = 'online', onActionClick }: UserProfileProps) => {
    const statusLabel = status === "online" ? "Online" : status === "away" ? "Ausente" : "Offline";
    const statusColor = status === "online" ? "bg-green-400" : status === "away" ? "bg-amber-400" : "bg-zinc-400";

    return (
        <div className={`flex items-center gap-2 px-2 pt-3 border-t dark:border-gray-700 border-gray-100`}>
            <div className="relative cursor-pointer">
                <div className="relative w-8 h-8 rounded-full overflow-hidden bg-zinc-400 flex items-center justify-center">
                    <UserImage url={avatar_url} name={name} className={""} />
                </div>
                <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 ${statusColor} rounded-full border-2 border-white dark:border-[#161616]`} />
            </div>
            <div className="flex-1 min-w-0 " >
                <p className="text-sm font-semibold truncate">{name}</p>
                <p className={`text-xs ${status === "online" ? "text-green-500" : "text-zinc-500"}`}>{statusLabel}</p>
            </div>
            <button
                onClick={onActionClick}
                className="dark:text-gray-400 cursor-pointer text-gray-500 hover:text-gray-700"
            >
                <List />
            </button>
        </div>
    );
};
