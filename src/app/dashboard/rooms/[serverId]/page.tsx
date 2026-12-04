"use client";

import { useEffect, useState } from "react";
import { getServerAction, getServerChannelAction, postChannelAction } from "@/app/actions/server";
import { Channel, Member } from "@/types/server.types";
import { ServerRoomTemplate } from "@/components/templates/ServerRoomTemplate";
import { useChat } from "@/hooks/useChat";
import { useVoiceCall } from "@/contexts/VoiceCallContext";
import { useParams } from "next/navigation";
import type { ServerRoomData } from "@/types/api.types";

export default function SalasPage() {
    const params = useParams();
    const serverId = params.serverId as string;
    const [activeChannel, setActiveChannel] = useState("");
    const [channels, setChannels] = useState<Channel[]>([]);
    const [members, setMembers] = useState<Member[]>([]);
    const [serverData, setServerData] = useState<ServerRoomData | null>(null);
    const [messageInput, setMessageInput] = useState("");
    const [modalconv, setModalConv] = useState(false);
    const [modalvoice, setModalVoice] = useState(false);
    const [modalfriends, setModalFriends] = useState(false);
    const currentChannel = channels.find((channel) => channel.name === activeChannel);
    const { messages, setMessages, sendMessage, stopTyping } = useChat({ channelId: currentChannel?.id || "" });
    const { joinVoiceChannel, leaveVoiceChannel, joinedTarget } = useVoiceCall();
    const joinedVoiceChannelId = joinedTarget?.type === "server-channel" ? joinedTarget.channelId : undefined;

    useEffect(() => {
        async function loadServer() {
            try {
                const response = await getServerAction(serverId);
                if (!response.success || !response.data) return;
                const data = response.data;
                const mappedChannels: Channel[] = data.channels.map((channel) => ({
                    id: channel.id,
                    name: channel.name,
                    type: channel.type,
                    unread: channel.unread ?? 0,
                    members: channel.members ?? 0,
                    maxMembers: channel.maxMembers ?? 10,
                }));
                setChannels(mappedChannels);
                setActiveChannel(mappedChannels[0]?.name || "");
                setMembers(data.members ?? []);
                setServerData(data);
            } catch (error) {
                console.error("Erro ao carregar servidor:", error);
            }
        }
        loadServer();
    }, [serverId]);

    useEffect(() => {
        if (!currentChannel?.id) return;
        async function loadMessages() {
            const response = await getServerChannelAction(serverId, currentChannel!.id);
            if (response.success && response.data) {
                setMessages(response.data.messages.map((message) => ({
                    ...message,
                    images: toArray(message.images),
                    gifs: toArray(message.gifs),
                })));
            } else {
                setMessages([]);
            }
        }
        loadMessages();
    }, [currentChannel, currentChannel?.id, serverId, setMessages]);

    async function handleCreateChannel(channel: { name: string; private: boolean; type: "text" | "voice" }) {
        try {
            const response = await postChannelAction(channel, serverId);
            if (!response.success) {
                if (modalconv) setModalConv(false);
                else setModalVoice(false);
            }
        } catch (error) {
            console.error("Error creating channel:", error);
        }
    }

    const handleJoinVoice = (channelId: string) => {
        if (joinedVoiceChannelId === channelId) {
            leaveVoiceChannel();
        } else {
            if (joinedVoiceChannelId) leaveVoiceChannel();
            joinVoiceChannel({ type: "server-channel", channelId });
        }
    };

    const sendOption = async ({ content, images, gifs }: { content: string; images: File[]; gifs: string[] }) => {
        if (!content.trim() && images.length === 0 && gifs.length === 0) return;
        await sendMessage({ content, images, gifs });
        stopTyping();
    };

    return (
        <ServerRoomTemplate
            serverId={serverId}
            serverName={serverData?.name ?? "Servidor"}
            serverIcon={serverData?.icon_url ?? undefined}
            activeChannel={activeChannel}
            channels={channels}
            members={members}
            messages={messages}
            joinedVoiceChannelId={joinedVoiceChannelId}
            modalConversationOpen={modalconv}
            modalVoiceOpen={modalvoice}
            modalFriendsOpen={modalfriends}
            onJoinVoice={handleJoinVoice}
            onSelectChannel={setActiveChannel}
            onConversationModalChange={setModalConv}
            onVoiceModalChange={setModalVoice}
            onFriendsModalChange={setModalFriends}
            onCreateChannel={handleCreateChannel}
            onSend={sendOption}
            messageInput={messageInput}
            setMessageInput={setMessageInput}
        />
    );
}

function toArray(value: unknown): string[] {
    if (!value) return [];
    if (Array.isArray(value)) return value.filter((item): item is string => typeof item === "string");
    if (typeof value !== "string") return [];
    try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
    } catch {
        return value.replace(/^{|}$/g, "").split(",").filter(Boolean);
    }
}