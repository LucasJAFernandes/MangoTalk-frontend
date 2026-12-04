import UserImage from "@/components/atoms/UserImage";
import type { ActivityFeedItem } from "@/types/dashboard.types";

interface ActivityListItemProps {
    activity: ActivityFeedItem;
    timeLabel: string;
    onClick: () => void;
}

export function ActivityListItem({ activity, timeLabel, onClick }: ActivityListItemProps) {
    return (
        <div
            onClick={onClick}
            className="flex items-start gap-3 group hover:bg-gray-50 dark:hover:bg-zinc-800/50 p-2 rounded-lg transition-colors cursor-pointer"
        >
            <div className="mt-0.5 w-7 h-7 relative rounded-full flex items-center justify-center flex-shrink-0 bg-green-100 text-green-600 dark:bg-zinc-800 dark:text-green-400">
                <UserImage
                    className="w-7 h-7 rounded-full"
                    url={activity.avatar_url || `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(activity.conversation_name)}&size=40`}
                    name={activity.conversation_name}
                />
            </div>
            <div className="flex-1 min-w-0">
                <h2 className="font-bold text-sm">{activity.conversation_name}</h2>
                <p className="text-sm leading-snug dark:text-gray-200 text-gray-700">
                    {activity.type === "direct" && <span className="font-semibold">{activity.from_name}</span>}
                    <span className="dark:text-gray-400 text-gray-500">{activity.is_mine ? " mandaste: " : " enviou: "}</span>
                    <span className="dark:text-gray-400 text-gray-500 italic truncate">
                        {activity.server_convite ? "Convite para servidor" : activity.content ? activity.content.slice(0, 20) + "..." : "Mídia"}
                    </span>
                </p>
            </div>
            <span className="text-xs flex-shrink-0 dark:text-gray-400 text-gray-500">{timeLabel}</span>
        </div>
    );
}