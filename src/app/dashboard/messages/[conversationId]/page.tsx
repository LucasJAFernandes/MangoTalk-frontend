"use client";

import { useEffect, useState, useCallback } from "react";
import { useUser } from "@/contexts/UserContext";
import { postacceptServerInviteAction } from "@/app/actions/conversations";
import { useChat } from "@/hooks/useChat";
import { useParams } from "next/navigation";
import { useVoiceCall } from "@/contexts/VoiceCallContext";
import { useMessagesPagination } from "@/hooks/useMessagesPagination";
import { ConversationTemplate } from "@/components/templates/ConversationTemplate";
import type { Contact } from "@/types/contact.types";

export default function MensagensPage() {
    const params = useParams();
    const user = useUser();
    const conversationId = params.conversationId as string;

    const [activeContact, setActiveContact] = useState<Contact | undefined>(undefined);
    const [showProfile, setShowProfile] = useState(false);
    const [messageInput, setMessageInput] = useState("");

    const {
        messages: realtimeMessages,
        setMessages: setRealtimeMessages,
        sendMessage,
        stopTyping,
    } = useChat({ conversationId: conversationId || "" });

    const { joinVoiceChannel, leaveVoiceChannel, joinedTarget } = useVoiceCall();

    const isInThisCall = joinedTarget?.type === "direct" && joinedTarget.conversationId === conversationId;

    const {
        loadData,
        loadMoreMessages,
        hasMore,
        isLoadingMore,
        hasMoreRef,
        isLoadingMoreRef,
        messagesEndRef,
        scrollContainerRef,
        topSentinelRef,
    } = useMessagesPagination({
        conversationId,
        realtimeMessages,
        setRealtimeMessages,
        setActiveContact,
    });

    const sendOption = async ({ content, images, gifs }: { content: string; images: File[]; gifs: string[] }) => {
        if (!content.trim() && images.length === 0 && gifs.length === 0) return;
        await sendMessage({ content, images, gifs });
        stopTyping();
    };

    const acceptInvite = async (serverId: string) => {
        try {
            const response = await postacceptServerInviteAction(serverId);
            if (response.success && response.data) {
                alert("Convite aceito com sucesso!");
            }
        } catch (error) {
            console.error("Erro ao aceitar convite:", error);
        }
    };

    const handleToggleCall = useCallback(() => {
        if (isInThisCall) {
            leaveVoiceChannel();
            return;
        }
        if (joinedTarget) {
            leaveVoiceChannel();
        }
        joinVoiceChannel({ type: "direct", conversationId });
    }, [isInThisCall, joinedTarget, leaveVoiceChannel, joinVoiceChannel, conversationId]);

    useEffect(() => {
        loadData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const sentinel = topSentinelRef.current;
        const container = scrollContainerRef.current;
        if (!sentinel || !container) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry.isIntersecting && hasMoreRef.current && !isLoadingMoreRef.current) {
                    loadMoreMessages();
                }
            },
            { root: container, rootMargin: "120px 0px 0px 0px", threshold: 0 }
        );

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [loadMoreMessages, hasMoreRef, isLoadingMoreRef, scrollContainerRef, topSentinelRef]);

    return (
        <ConversationTemplate
            activeContact={activeContact}
            isInThisCall={isInThisCall}
            onToggleCall={handleToggleCall}
            showProfile={showProfile}
            onToggleProfile={() => setShowProfile((prev) => !prev)}
            messages={realtimeMessages}
            currentUserId={user?.user_id}
            isLoadingMore={isLoadingMore}
            hasMore={hasMore}
            topSentinelRef={topSentinelRef as React.RefObject<HTMLDivElement>}
            scrollContainerRef={scrollContainerRef as React.RefObject<HTMLDivElement>}
            messagesEndRef={messagesEndRef as React.RefObject<HTMLDivElement>}
            onAcceptInvite={acceptInvite}
            onSend={sendOption}
            messageInput={messageInput}
            setMessageInput={setMessageInput}
        />
    );
}