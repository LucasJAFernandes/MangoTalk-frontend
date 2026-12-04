"use client";
import { getDashboardAction } from '@/app/actions/pages';
import { DashboardTemplate } from "@/components/templates/DashboardTemplate";
import { startTransition, useEffect, useState } from 'react';
import { DashboardData } from '@/types/dashboard.types';
import { usePresence } from '@/hooks/usePresence';

export default function DashboardHome() {
    const [content, setContent] = useState<DashboardData | null>(null);
    const initialFriends = (content?.online_friends || []).map((friend) => ({
        ...friend,
        status: friend.status === "online" ? "online" as const : "offline" as const,
    }));
    const { onlineUsers } = usePresence(initialFriends);
    const onlineFriendsList = Array.from(onlineUsers.values());
    async function loadData() {
        try {
            const response = await getDashboardAction();
            if (response.success && response.data) {
                startTransition(() => setContent(response.data));
            }
        } catch (error) {
            console.error("Erro ao carregar:", error);
        }
    }

    useEffect(() => {
        loadData();
    }, []);
    return <DashboardTemplate content={content} onlineFriends={onlineFriendsList} />;
}