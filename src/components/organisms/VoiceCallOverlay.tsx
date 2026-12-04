"use client";

import { useState, useRef } from "react";
import { useVoiceCall } from "@/contexts/VoiceCallContext";
import { useUser } from "@/contexts/UserContext";
import { Users, Maximize2, Check, Mic, LogOut } from "lucide-react";
import { ParticipantTile } from "@/components/atoms/ParticipantTile";
import { ParticipantRow } from "@/components/molecules/ParticipantRow";
import { CallControls } from "@/components/molecules/CallControls";
import { DraggableMiniBar } from "@/components/molecules/DraggableMiniBar";
import { ParticipantAudio } from "@/components/organisms/ParticipantAudio";
import { getParticipantAvatar, getLabelForTarget } from "@/lib/utils/participant";
import { ControlButton } from "@/components/atoms/ControlButton";

export const VoiceCallOverlay = () => {
    const {
        joinedTarget,
        participants,
        isMuted,
        toggleMute,
        leaveVoiceChannel,
        toggleCamera,
        localParticipant,
        isCameraEnabled,
    } = useVoiceCall();

    const user = useUser();
    const [expanded, setExpanded] = useState(true);
    const [showParticipants, setShowParticipants] = useState(true);
    const mouseDownOnOverlay = useRef(false);

    if (!joinedTarget) return null;

    const nonNullParticipants = participants.filter(
        (p): p is NonNullable<typeof p> => p !== null
    );

    const audioElements = nonNullParticipants.map((p) => (
        <ParticipantAudio key={p.identity} participant={p} />
    ));

    if (!expanded) {
        return (
            <>
                {audioElements}
                <DraggableMiniBar>
                    <ControlButton
                        onClick={toggleMute}
                        icon={isMuted ? <Check /> : <Mic />}
                        label={isMuted ? "Ativar microfone" : "Desativar microfone"}
                        size="sm"
                    />
                    <ControlButton
                        onClick={() => setExpanded(true)}
                        icon={<Maximize2 />}
                        label="Expandir"
                        size="sm"
                    />
                    <ControlButton
                        onClick={leaveVoiceChannel}
                        icon={<LogOut />}
                        label="Sair"
                        variant="danger"
                        size="sm"
                    />
                </DraggableMiniBar>
            </>
        );
    }

    const handleOverlayMouseDown = (e: React.MouseEvent) => {
        mouseDownOnOverlay.current = e.target === e.currentTarget;
    };

    const handleOverlayMouseUp = (e: React.MouseEvent) => {
        if (mouseDownOnOverlay.current && e.target === e.currentTarget) {
            setExpanded(false);
        }
        mouseDownOnOverlay.current = false;
    };

    const allParticipants = [localParticipant, ...nonNullParticipants].filter(
        (p): p is NonNullable<typeof p> => p !== null
    );

    return (
        <>
            {audioElements}
            <div
                className="fixed inset-0 z-50 bg-black/30 flex items-stretch py-6 pr-6 pl-0"
                onMouseDown={handleOverlayMouseDown}
                onMouseUp={handleOverlayMouseUp}
            >
                <div className="w-60 flex-shrink-0 pointer-events-none" />

                <div className="flex-1 bg-white dark:bg-[#181818] rounded-2xl border border-[#ede9e0] dark:border-zinc-700/40 flex flex-col overflow-hidden shadow-xl">
                    {/* Header */}
                    <div className="flex items-center justify-between px-5 py-4 border-b border-[#ede9e0] dark:border-zinc-700/40 flex-shrink-0">
                        <div className="flex items-center gap-2.5">
                            <ControlButton
                                onClick={() => setExpanded(false)}
                                icon={<Check />}
                                label="Minimizar"
                                size="sm"
                            />
                            <div>
                                <p className="font-medium text-[15px]">
                                    {getLabelForTarget(joinedTarget)}
                                </p>
                            </div>
                        </div>
                        <ControlButton
                            onClick={() => setShowParticipants((v) => !v)}
                            icon={<Users />}
                            label="Participantes"
                            size="sm"
                        />
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex min-h-0">
                        {/* Video Grid */}
                        <div className="flex-1 p-4 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] auto-rows-fr gap-3 min-h-0 overflow-y-auto">
                            {allParticipants.map((p) => {
                                const isLocal = p === localParticipant;
                                const name = isLocal
                                    ? `${user?.name ?? "Tu"} (tu)`
                                    : p?.name || p?.identity || "Participante";

                                return (
                                    <ParticipantTile
                                        key={p?.identity || "self"}
                                        participant={p}
                                        name={name}
                                        identity={p?.identity || "self"}
                                        avatarUrl={isLocal ? user?.avatar_url : getParticipantAvatar(p)}
                                        cameraEnabled={isLocal ? isCameraEnabled : p?.isCameraEnabled || false}
                                        muted={isLocal ? isMuted : !p?.isMicrophoneEnabled}
                                    />
                                );
                            })}
                        </div>

                        {/* Participant List */}
                        {showParticipants && (
                            <div className="w-[200px] flex-shrink-0 border-l border-[#ede9e0] dark:border-zinc-700/40 p-3.5 overflow-y-auto">
                                <p className="text-xs text-[#9a8f80] dark:text-zinc-500 mb-2.5">
                                    {allParticipants.length} participante{allParticipants.length !== 1 ? "s" : ""}
                                </p>
                                <div className="flex flex-col gap-1">
                                    {allParticipants.map((p) => {
                                        const isLocal = p === localParticipant;
                                        const name = isLocal
                                            ? `${user?.name ?? "Tu"} (tu)`
                                            : p?.name || p?.identity || "Participante";

                                        return (
                                            <ParticipantRow
                                                key={p?.identity || "self"}
                                                name={name}
                                                identity={p?.identity || "self"}
                                                avatarUrl={isLocal ? user?.avatar_url : getParticipantAvatar(p)}
                                                muted={isLocal ? isMuted : !p?.isMicrophoneEnabled}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Controls */}
                    <CallControls
                        isMuted={isMuted}
                        isCameraEnabled={isCameraEnabled}
                        onToggleMute={toggleMute}
                        onToggleCamera={toggleCamera}
                        onLeave={leaveVoiceChannel}
                    />
                </div>
            </div>
        </>
    );
};

export default VoiceCallOverlay;