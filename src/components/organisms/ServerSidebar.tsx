"use client";

import { useRouter } from "next/navigation";
import { Channel, Member } from "@/types/server.types";
import { postExitServerAction } from "@/app/actions/server";
import { ServerHeader } from "@/components/atoms/ServerHeader";
import { ServerActions } from "@/components/molecules/ServerActions";
import { TextChannelsList } from "@/components/molecules/TextChannelsList";
import { VoiceChannelsList } from "@/components/molecules/VoiceChannelsList";
import { MembersSection } from "@/components/molecules/MembersSection";

export function ServerSidebar({
    TEXT_CHANNELS,
    VOICE_CHANNELS,
    members,
    serverName,
    serverIcon,
    serverId,
    onJoinVoice,
    onSwapChannel,
    activeVoiceChannel,
    activeChatChannel,
    setModalConv,
    setModalVoice,
    setModalFriends,
    open = false,
    onClose,
}: {
    TEXT_CHANNELS: Channel[];
    VOICE_CHANNELS: Channel[];
    members: Member[];
    serverName: string;
    serverIcon?: string;
    serverId: string;
    onJoinVoice: (channelId: string) => void;
    onSwapChannel: (channelName: string) => void;
    activeChatChannel?: string;
    activeVoiceChannel?: string;
    setModalConv: (value: boolean) => void;
    setModalVoice: (value: boolean) => void;
    setModalFriends: (value: boolean) => void;
    open?: boolean;
    onClose?: () => void;
}) {
    const router = useRouter();

    async function exitServer(serverId: string) {
        try {
            if (confirm("Tem a certeza que deseja sair do servidor?")) {
                const response = await postExitServerAction(serverId);
                if (response.success) {
                    router.push("/dashboard/rooms");
                }
            }
        } catch (error) {
            console.error("Error exiting server:", error);
        }
    }

    return (
        <>
            {open && <button type="button" aria-label="Fechar canais do servidor" onClick={onClose} className="fixed inset-0 z-30 bg-black/40 lg:hidden" />}
            <aside className={`fixed inset-y-0 right-0 z-40 flex w-[min(85vw,300px)] flex-col overflow-y-auto border-l border-[#ede9e0] bg-white transition-transform duration-200 dark:border-zinc-700/60 dark:bg-[#1e1e1e] lg:static lg:z-auto lg:w-[240px] lg:translate-x-0 ${open ? "translate-x-0" : "translate-x-full"}`}>
                <ServerHeader serverName={serverName} serverIcon={serverIcon} />

                <ServerActions
                    onInvite={() => setModalFriends(true)}
                    onExit={() => exitServer(serverId)}
                />

                <TextChannelsList
                    channels={TEXT_CHANNELS}
                    activeChannel={activeChatChannel}
                    onChannelClick={(channelName) => { onSwapChannel(channelName); onClose?.(); }}
                    onAddClick={() => setModalConv(true)}
                />

                <VoiceChannelsList
                    channels={VOICE_CHANNELS}
                    activeChannel={activeVoiceChannel}
                    onChannelClick={(channelId) => { onJoinVoice(channelId); onClose?.(); }}
                    onAddClick={() => setModalVoice(true)}
                />

                <MembersSection members={members} />
            </aside>
        </>
    );
}
