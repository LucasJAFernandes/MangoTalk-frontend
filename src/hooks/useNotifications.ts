import { startTransition, useState, useEffect, useCallback } from "react";
import { getNotificationsAction } from "@/app/actions/pages";
import { ActivityItem } from "@/types/notifications.types";

interface UseNotificationsOptions {
    autoLoad?: boolean;
    interval?: number;
}

export const useNotifications = ({
    autoLoad = true,
    interval
}: UseNotificationsOptions = {}) => {
    const [notifications, setNotifications] = useState<ActivityItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const unreadCount = notifications.length;

    const loadNotifications = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await getNotificationsAction();
            if (response.success) {
                setNotifications(response.data.notifications || []);
            } else {
                setError(response.error);
            }
        } catch (error) {
            setError("Erro ao carregar notificações");
            console.error("Erro ao carregar notificações:", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        if (autoLoad) {
            startTransition(() => {
                void loadNotifications();
            });
        }
    }, [autoLoad, loadNotifications]);
    useEffect(() => {
        if (!interval) return;

        const timer = setInterval(() => {
            loadNotifications();
        }, interval);

        return () => clearInterval(timer);
    }, [interval, loadNotifications]);

    return {
        notifications,
        isLoading,
        error,
        unreadCount,
        loadNotifications,
        clearNotifications: () => setNotifications([]),
    };
};