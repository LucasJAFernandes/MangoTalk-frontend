"use client";

import { useEffect, useState } from "react";
import { useSocket } from "@/contexts/SocketContext";
import { useUser } from "@/contexts/UserContext";

interface PresenceUser {
    id: string;
    name: string;
    avatar_url: string | null;
}

interface InitialFriend {
    id: string;
    name: string;
    avatar_url: string | null;
    status: "online" | "offline";
}

interface PresenceUpdateEvent {
    userId: string;
    status: "online" | "offline";
    user: PresenceUser | null;
}

export function usePresence(initialFriends: InitialFriend[] = []) {
    const currentUser = useUser();
    const { socket } = useSocket();
    const [socketUsers, setSocketUsers] = useState<Map<string, PresenceUser | null>>(new Map());
    const onlineUsers = new Map<string, PresenceUser>(
        initialFriends
            .filter((friend) => friend.status === "online")
            .map((friend) => [friend.id, friend]),
    );
    socketUsers.forEach((presenceUser, userId) => {
        if (presenceUser) onlineUsers.set(userId, presenceUser);
        else onlineUsers.delete(userId);
    });

    useEffect(() => {
        if (!socket) return;

        const handleUpdate = ({ userId, status, user: presenceUser }: PresenceUpdateEvent) => {
            if (userId === currentUser?.user_id) return;
            setSocketUsers((prev) => {
                const next = new Map(prev);
                if (status === "online" && presenceUser) next.set(userId, presenceUser);
                else next.set(userId, null);
                return next;
            });
        };

        socket.on("presence:update", handleUpdate);
        return () => { socket.off("presence:update", handleUpdate); };
    }, [socket, currentUser?.user_id]);

    const isOnline = (userId: string) => onlineUsers.has(userId);

    return { onlineUsers, isOnline };
}