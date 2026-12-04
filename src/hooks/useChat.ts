"use client";

import { useEffect, useState, useCallback } from "react";
import { useSocket } from "@/contexts/SocketContext";
import { postImagesAction } from "@/app/actions/images";
import { getSafeGifUrl } from "@/lib/gif-security";
import type {
    ChatMessage,
    ChatMessageDeletedEvent,
    ChatMessageEditedEvent,
    ChatTypingUser,
} from "@/types/chat.types";

interface UseChatProps {
    channelId?: string;
    conversationId?: string;
    receiverId?: string;
    onMessageReceived?: (message: ChatMessage) => void;
}

export function useChat({ channelId, onMessageReceived, receiverId, conversationId }: UseChatProps) {
    const { socket } = useSocket();

    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [typingUsers, setTypingUsers] = useState<ChatTypingUser[]>([]);

    useEffect(() => {
        if (!socket || !channelId) return;

        socket.emit("chat:join", channelId);

        return () => {
            socket.emit("chat:leave", channelId);
        };
    }, [socket, channelId]);

    useEffect(() => {
        if (!socket) return;

        const handleMessage = (message: ChatMessage) => {
            setMessages((prev) => [...prev, message]);
            if (onMessageReceived) {
                onMessageReceived(message);
            }
        };

        const handleEdited = ({
            messageId,
            content,
            updatedAt,
        }: ChatMessageEditedEvent) => {
            setMessages((prev) =>
                prev.map((msg) =>
                    msg.id === messageId
                        ? {
                            ...msg,
                            content,
                            updatedAt,
                        }
                        : msg
                )
            );
        };

        const handleDeleted = ({ messageId }: ChatMessageDeletedEvent) => {
            setMessages((prev) =>
                prev.filter((msg) => msg.id !== messageId)
            );
        };

        const handleTyping = (user: ChatTypingUser) => {
            setTypingUsers((prev) => {
                const exists = prev.find(
                    (u) => u.userId === user.userId
                );

                if (exists) return prev;

                return [...prev, user];
            });
        };

        const handleStopTyping = ({ userId }: ChatTypingUser) => {
            setTypingUsers((prev) =>
                prev.filter((u) => u.userId !== userId)
            );
        };

        socket.on("chat:message", handleMessage);
        socket.on("chat:edited", handleEdited);
        socket.on("chat:deleted", handleDeleted);

        socket.on("chat:typing", handleTyping);
        socket.on("chat:stop-typing", handleStopTyping);

        return () => {
            socket.off("chat:message", handleMessage);
            socket.off("chat:edited", handleEdited);
            socket.off("chat:deleted", handleDeleted);

            socket.off("chat:typing", handleTyping);
            socket.off("chat:stop-typing", handleStopTyping);
        };
    }, [socket, onMessageReceived]);

    // SEND MESSAGE
    const sendMessage = useCallback(
        async (data: string | { content: string; images: File[]; gifs: string[] }) => {
            if (!socket) return;

            const isString = typeof data === "string";
            const content = isString ? data : data.content;
            const images = isString ? [] : data.images;
            const gifs = isString
                ? []
                : data.gifs.flatMap((gif) => {
                    const safeUrl = getSafeGifUrl(gif);
                    return safeUrl ? [safeUrl] : [];
                });

            if (!content.trim() && images.length === 0 && gifs.length === 0) return;

            // upload das imagens antes de emitir
            const uploadResult = images.length > 0 ? await postImagesAction(images) : null;
            const imageUrls = uploadResult?.success ? uploadResult.data.urls : [];
            const payload = { content, images: imageUrls, gifs };

            if (channelId) socket.emit("chat:message", { ...payload, channelId });
            else if (conversationId) socket.emit("chat:message", { ...payload, conversationId });
            else if (receiverId) socket.emit("chat:message", { ...payload, receiverId });
        },
        [socket, channelId, conversationId, receiverId]
    );
    // EDIT MESSAGE
    const editMessage = useCallback(
        (messageId: string, content: string) => {
            if (!socket) return;

            socket.emit("chat:edit", {
                messageId,
                content,
            });
        },
        [socket]
    );

    // DELETE MESSAGE
    const deleteMessage = useCallback(
        (messageId: string) => {
            if (!socket) return;

            socket.emit("chat:delete", {
                messageId,
            });
        },
        [socket]
    );

    // REACTION
    const reactToMessage = useCallback(
        (messageId: string, emoji: string) => {
            if (!socket) return;

            socket.emit("chat:react", {
                messageId,
                emoji,
                channelId,
            });
        },
        [socket, channelId]
    );

    // TYPING
    const startTyping = useCallback(() => {
        if (!socket) return;

        socket.emit("chat:typing", {
            channelId,
        });
    }, [socket, channelId]);

    const stopTyping = useCallback(() => {
        if (!socket) return;

        socket.emit("chat:stop-typing", {
            channelId,
        });
    }, [socket, channelId]);

    return {
        messages,
        setMessages,

        typingUsers,

        sendMessage,
        editMessage,
        deleteMessage,
        reactToMessage,

        startTyping,
        stopTyping,
    };
}