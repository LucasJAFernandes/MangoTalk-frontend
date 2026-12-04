import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { getConversationsMessagesAction } from "@/app/actions/conversations";
import type { Dispatch, SetStateAction } from "react";
import type { Contact } from "@/types/contact.types";
import type { ChatMessage } from "@/types/chat.types";

function mergeUniqueById<T extends { id: string; createdAt: string }>(a: T[], b: T[]): T[] {
    const map = new Map<string, T>();
    for (const item of a) map.set(item.id, item);
    for (const item of b) map.set(item.id, item);
    return Array.from(map.values()).sort(
        (x, y) => new Date(x.createdAt).getTime() - new Date(y.createdAt).getTime()
    );
}

function toArray(value: unknown): string[] {
    if (!value) return [];
    if (Array.isArray(value)) return value.filter((item): item is string => typeof item === "string");
    if (typeof value === "string") {
        try {
            const parsed = JSON.parse(value);
            return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
        } catch {
            return value.replace(/^{|}$/g, "").split(",").filter(Boolean);
        }
    }
    return [];
}

export function useMessagesPagination({
    conversationId,
    realtimeMessages,
    setRealtimeMessages,
    setActiveContact,
}: {
    conversationId: string;
    realtimeMessages: ChatMessage[];
    setRealtimeMessages: Dispatch<SetStateAction<ChatMessage[]>>;
    setActiveContact: Dispatch<SetStateAction<Contact | undefined>>;
}) {
    const [hasMore, setHasMore] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    const nextCursorRef = useRef<string | null>(null);
    const hasMoreRef = useRef(true);
    const isLoadingMoreRef = useRef(false);
    const isFirstLoad = useRef(true);
    const isPrependingRef = useRef(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const topSentinelRef = useRef<HTMLDivElement>(null);

    const loadData = useCallback(async () => {
        try {
            const response = await getConversationsMessagesAction(conversationId);
            if (response.success && response.data) {
                setRealtimeMessages(
                    response.data.messages.map((msg) => ({
                        ...msg,
                        images: toArray(msg.images),
                        gifs: toArray(msg.gifs),
                    }))
                );
                setActiveContact(response.data.conversation);

                const cursor = response.data.nextCursor ?? null;
                nextCursorRef.current = cursor;
                hasMoreRef.current = !!cursor;
                setHasMore(!!cursor);
            }
        } catch (error) {
            console.error("Erro ao carregar mensagens:", error);
        }
    }, [conversationId, setRealtimeMessages, setActiveContact]);

    const loadMoreMessages = useCallback(async () => {
        if (!hasMoreRef.current || isLoadingMoreRef.current || !nextCursorRef.current) return;

        const cursorToUse = nextCursorRef.current;
        isLoadingMoreRef.current = true;
        setIsLoadingMore(true);

        const container = scrollContainerRef.current;
        const prevScrollHeight = container?.scrollHeight ?? 0;
        const prevScrollTop = container?.scrollTop ?? 0;

        const finishLoading = () => {
            isLoadingMoreRef.current = false;
            setIsLoadingMore(false);
        };

        try {
            const response = await getConversationsMessagesAction(conversationId, cursorToUse);
            if (response.success && response.data) {
                const older = response.data.messages.map((msg) => ({
                    ...msg,
                    images: toArray(msg.images),
                    gifs: toArray(msg.gifs),
                }));

                isPrependingRef.current = true;
                setRealtimeMessages((prev) => mergeUniqueById(older, prev));

                const newCursor = response.data.nextCursor ?? null;
                nextCursorRef.current = newCursor;
                hasMoreRef.current = !!newCursor;
                setHasMore(!!newCursor);

                requestAnimationFrame(() => {
                    if (container) {
                        const newScrollHeight = container.scrollHeight;
                        container.scrollTop = newScrollHeight - prevScrollHeight + prevScrollTop;
                    }
                    finishLoading();
                });
            } else {
                finishLoading();
            }
        } catch (error) {
            console.error("Erro ao carregar mensagens antigas:", error);
            finishLoading();
        }
    }, [conversationId, setRealtimeMessages]);

    useLayoutEffect(() => {
        if (realtimeMessages.length === 0) return;

        if (isPrependingRef.current) {
            isPrependingRef.current = false;
            return;
        }

        messagesEndRef.current?.scrollIntoView({
            behavior: isFirstLoad.current ? "auto" : "smooth",
        });
        isFirstLoad.current = false;
    }, [realtimeMessages]);

    return {
        loadData,
        loadMoreMessages,
        hasMore,
        isLoadingMore,
        hasMoreRef,
        isLoadingMoreRef,
        messagesEndRef,
        scrollContainerRef,
        topSentinelRef,
    };
}