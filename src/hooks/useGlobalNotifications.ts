// 📁 src/hooks/useGlobalNotifications.ts
"use client";

import { useEffect } from "react";
import { useSocket } from "@/contexts/SocketContext";
import { useUser } from "@/contexts/UserContext";

interface Message {
    id: string;
    channelId: string;
    content: string;
    userId: string;
    users: {
        avatar_url: string;
        id: string;
        name: string;
    };
    createdAt: string;
}

interface UseGlobalNotificationsOptions {
    ignoreOwnMessages?: boolean;
    onlyWhenHidden?: boolean;
    autoCloseDelay?: number;
    soundUrl?: string;
}

export function useGlobalNotifications({
    ignoreOwnMessages = true,
    onlyWhenHidden = true,
    autoCloseDelay = 5000,
    soundUrl,
}: UseGlobalNotificationsOptions = {}) {
    const { socket } = useSocket();
    const user = useUser();

    useEffect(() => {
        if (typeof window === "undefined") return;

        if ("Notification" in window && Notification.permission === "default") {
            Notification.requestPermission();
        }
    }, []);

    useEffect(() => {
        if (!socket || !user) return;

        const handleNewMessage = (message: Message) => {
            if (!message?.users?.id) {
                console.warn("🔔 Mensagem sem dados de usuário:", message);
                return;
            }
            if (ignoreOwnMessages && message.users.id === user.user_id) {
                return;
            }

            if (onlyWhenHidden && document.visibilityState === "visible") {
                return;
            }
            if (!("Notification" in window) || Notification.permission !== "granted") {
                return;
            }
            const notification = new Notification(
                `Nova mensagem de ${message.users.name}`,
                {
                    body: message.content.length > 100
                        ? message.content.substring(0, 100) + "..."
                        : message.content,
                    icon: message.users.avatar_url || "/default_avatar.png",
                    tag: message.channelId,
                    silent: false,
                }
            );

            setTimeout(() => notification.close(), autoCloseDelay);

            if (soundUrl) {
                try {
                    const audio = new Audio(soundUrl);
                    audio.play().catch(() => {
                    });
                } catch {
                }
            }
        };

        socket.on("chat:message", handleNewMessage);

        return () => {
            socket.off("chat:message", handleNewMessage);
        };
    }, [socket, user, ignoreOwnMessages, onlyWhenHidden, autoCloseDelay, soundUrl]);
    return {
        requestPermission: async () => {
            if (typeof window === "undefined") return;
            if ("Notification" in window) {
                return await Notification.requestPermission();
            }
        },
        isPermissionGranted: () => {
            if (typeof window === "undefined") return false;
            return "Notification" in window && Notification.permission === "granted";
        },
    };
}