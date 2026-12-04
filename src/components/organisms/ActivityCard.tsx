"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/atoms/Button";
import { SkeletonListItem } from "@/components/molecules/SkeletonListItem";
import { ActivityListItem } from "@/components/molecules/ActivityListItem";
import { timeAgo } from "@/lib/utils/timeago";
import { useMemo } from "react";
import { useUser } from "@/contexts/UserContext";
import type { ActivityFeedItem, Conversation } from "@/types/dashboard.types";
interface Props {
    conversations?: Conversation[];
}

export function ActivityCard({ conversations = [] }: Props) {
    const router = useRouter();
    const user = useUser();
    const activities = useMemo(() => {
        return conversations
            .flatMap((conversation): ActivityFeedItem[] => {
                const lastMessage = conversation.last_message;
                if (!lastMessage) return [];
                const otherParticipant = conversation.participants.find((participant) => participant.id !== user?.user_id);
                return [{
                    conversation_id: conversation.id,
                    id: lastMessage.id,
                    type: conversation.type,
                    server_convite: lastMessage.server_convite,
                    avatar_url:
                        conversation.avatar_url ||
                        (conversation.type === "direct" ? otherParticipant?.avatar_url ?? null : null),
                    from_name:
                        conversation.type === "group" ? conversation.name || "Grupo" : lastMessage.is_mine ? "Tu" : lastMessage.sender.name,
                    conversation_name:
                        conversation.type === "group" ? conversation.name || "Grupo" : otherParticipant?.name || "Desconhecido",
                    content: lastMessage.content,
                    created_at: lastMessage.created_at,
                    is_mine: lastMessage.is_mine,
                }];
            })
            .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }, [conversations, user?.user_id]);
    return (
        <div className="col-span-1 rounded-2xl p-5 border dark:bg-[#1e1e1e] dark:border-[#2a2a2a] bg-white border-gray-100">
            <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-base">Conversas recentes</h2>
            </div>

            {activities.length === 0 ? (
                <SkeletonListItem />
            ) : (
                <div className="space-y-3 min-h-60 max-h-60 overflow-auto pr-1">
                    {activities.map((activity) => (
                        <ActivityListItem
                            key={activity.id}
                            activity={activity}
                            timeLabel={timeAgo(activity.created_at)}
                            onClick={() => router.push(`/dashboard/messages/${activity.conversation_id}`)}
                        />
                    ))}
                </div>
            )}

            <Button
                variant="ghost"
                className="mt-3 w-full text-orange-500 justify-center hover:gap-2"
                rightIcon={<ArrowRight size={16} />}
                onClick={() => router.push("/dashboard/messages/")}
            >
                Ver todas as conversas
            </Button>
        </div>
    );
}