import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Dialog } from "@/components/atoms/Dialog";
import { InputBox } from "@/components/organisms/InputBox";
import { ModalAddServerFriends } from "@/components/organisms/ModalInviteServer";
import { ModalCreateChannel } from "@/components/organisms/ModalCreate";
import { ServerSidebar } from "@/components/organisms/ServerSidebar";
import { getSafeGifUrl } from "@/lib/gif-security";
import { formatMessageDate } from "@/lib/utils";
import type { Channel, Member } from "@/types/server.types";
import type { ChatMessage } from "@/types/chat.types";

interface ServerRoomTemplateProps {
    serverId: string;
    serverName: string;
    serverIcon?: string;
    activeChannel: string;
    channels: Channel[];
    members: Member[];
    messages: ChatMessage[];
    joinedVoiceChannelId?: string;
    modalConversationOpen: boolean;
    modalVoiceOpen: boolean;
    modalFriendsOpen: boolean;
    onJoinVoice: (channelId: string) => void;
    onSelectChannel: (channelName: string) => void;
    onConversationModalChange: (open: boolean) => void;
    onVoiceModalChange: (open: boolean) => void;
    onFriendsModalChange: (open: boolean) => void;
    onCreateChannel: (channel: { name: string; private: boolean; type: "text" | "voice" }) => void;
    onSend: (data: { content: string; images: File[]; gifs: string[] }) => void;
    messageInput: string;
    setMessageInput: (value: string) => void;
}

export function ServerRoomTemplate({
    serverId,
    serverName,
    serverIcon,
    activeChannel,
    channels,
    members,
    messages,
    joinedVoiceChannelId,
    modalConversationOpen,
    modalVoiceOpen,
    modalFriendsOpen,
    onJoinVoice,
    onSelectChannel,
    onConversationModalChange,
    onVoiceModalChange,
    onFriendsModalChange,
    onCreateChannel,
    onSend,
    messageInput,
    setMessageInput,
}: ServerRoomTemplateProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden font-sans text-[#1a1510] bg-[#f9f6f1] dark:text-white dark:bg-[#141414] lg:flex-row">
            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
                <div className="flex h-14 flex-shrink-0 items-center justify-between border-b border-[#ede9e0] bg-white px-4 dark:border-zinc-700/40 dark:bg-[#181818] sm:px-5">
                    <span className="font-semibold text-[14px]">#{activeChannel}</span>
                    <button type="button" aria-label="Abrir canais do servidor" onClick={() => setSidebarOpen(true)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#ede9e0] text-[#7a6f60] lg:hidden dark:border-zinc-700 dark:text-zinc-300">
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                </div>
                <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain bg-[#faf7f2] px-3 py-4 [touch-action:pan-y] dark:bg-[#181818] sm:px-6">
                    <div className="flex items-center justify-center my-3">
                        <span className="text-[11.5px] font-semibold text-[#9a8f80] dark:text-zinc-500 bg-[#ede9e0] dark:bg-zinc-700/50 px-3 py-1 rounded-full">Hoje</span>
                    </div>
                    {messages.map((msg) => (
                        <div key={msg.id} className="flex items-start gap-3 px-2 py-2 rounded-[12px] hover:bg-[#f0ece5] dark:hover:bg-zinc-700/30 group transition-colors">
                            <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">
                                {msg.users.avatar_url ? (
                                    <Image src={msg.users.avatar_url} alt="Avatar" className="w-full h-full object-cover rounded-full" width={36} height={36} />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-zinc-500 rounded-full text-white text-sm font-bold">{msg.users.name.charAt(0)}</div>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-baseline gap-2 mb-0.5">
                                    <span className="text-[13.5px] font-bold">{msg.users.name}</span>
                                    <span className="text-[11px] text-[#9a8f80] dark:text-zinc-500">{formatMessageDate(msg.createdAt)}</span>
                                </div>
                                {msg.images?.length > 0 && <div className="flex flex-wrap gap-1.5 mt-1.5">{msg.images.map((url: string, i: number) => <Image key={i} src={url} alt="" className="max-w-[150px] max-h-[200px] rounded-lg object-cover cursor-pointer hover:opacity-90 transition-opacity" onClick={() => window.open(url, "_blank")} />)}</div>}
                                {msg.gifs?.length > 0 && <div className="flex flex-wrap gap-1.5 mt-1.5">{msg.gifs.map((url: string, i: number) => { const safeUrl = getSafeGifUrl(url); return safeUrl ? <Image key={`${safeUrl}-${i}`} src={safeUrl} alt="" className="max-w-[150px] rounded-lg cursor-pointer hover:opacity-90 transition-opacity" onClick={() => window.open(safeUrl, "_blank", "noopener,noreferrer")} /> : null; })}</div>}
                                {msg.content.split("\n").map((line: string, i: number) => <p key={i} className="text-[13.5px] text-[#2d2520] dark:text-zinc-200 leading-snug">{line}</p>)}
                            </div>
                        </div>
                    ))}
                </div>
                <InputBox onSend={onSend} messageInput={messageInput} setMessageInput={setMessageInput} />
            </div>
            <ServerSidebar
                TEXT_CHANNELS={channels.filter((channel) => channel.type === "text")}
                VOICE_CHANNELS={channels.filter((channel) => channel.type === "voice")}
                members={members}
                serverId={serverId}
                serverName={serverName}
                serverIcon={serverIcon}
                onJoinVoice={onJoinVoice}
                onSwapChannel={onSelectChannel}
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                activeChatChannel={activeChannel || undefined}
                activeVoiceChannel={joinedVoiceChannelId}
                setModalConv={onConversationModalChange}
                setModalVoice={onVoiceModalChange}
                setModalFriends={onFriendsModalChange}
            />
            <Dialog open={modalConversationOpen} onOpenChange={onConversationModalChange}><ModalCreateChannel type="conversation" setModal={onConversationModalChange} open={modalConversationOpen} onCreate={onCreateChannel} /></Dialog>
            <Dialog open={modalVoiceOpen} onOpenChange={onVoiceModalChange}><ModalCreateChannel type="voice" setModal={onVoiceModalChange} open={modalVoiceOpen} onCreate={onCreateChannel} /></Dialog>
            <Dialog open={modalFriendsOpen} onOpenChange={onFriendsModalChange}><ModalAddServerFriends setModal={onFriendsModalChange} open={modalFriendsOpen} serverId={serverId} /></Dialog>
        </div>
    );
}