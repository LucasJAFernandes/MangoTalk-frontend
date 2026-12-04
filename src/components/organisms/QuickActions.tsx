"use client";
import { Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { FriendTile } from "@/components/molecules/FriendTile";

interface Friend {
    id: string;
    name: string;
    avatar_url?: string;
}

export function QuickActions({ friends }: { friends: Friend[] }) {
    const router = useRouter();

    return (
        <div className="rounded-2xl p-5 border dark:bg-[#1e1e1e] dark:border-[#2a2a2a] bg-white border-gray-100">
            <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-base dark:text-white">Amigos online</h2>
            </div>

            {friends.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-50 dark:bg-[#262626]">
                        <Users className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                    </div>
                    <p className="text-xs text-gray-400 dark:text-gray-500">Nenhum amigo online agora</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-3 max-h-60 min-h-60 overflow-auto pr-1">
                    {friends.map((friend) => (
                        <FriendTile key={friend.id} friend={friend} onClick={() => router.push(`/friend/${friend.id}`)} />
                    ))}
                </div>
            )}
        </div>
    );
}