"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
    Room,
    RoomEvent,
    RemoteParticipant,
    RemoteTrack,
    RemoteTrackPublication,
    LocalAudioTrack,
    LocalTrackPublication,
    Track,
} from "livekit-client";
import { Socket } from "socket.io-client";
import { useSettings } from "@/hooks/useSettings";

type MicMode = "voice" | "ptt";

// Namespace explícito para evitar qualquer ambiguidade entre
// um channelId de servidor e um conversationId de chamada direta,
// mesmo que por coincidência tivessem o mesmo valor.
export type VoiceTarget =
    | { type: "server-channel"; channelId: string }
    | { type: "direct"; conversationId: string };
/*
function buildRoomKey(target: VoiceTarget): string {
    switch (target.type) {
        case "server-channel":
            return `channel:${target.channelId}`;
        case "direct":
            return `direct:${target.conversationId}`;
    }
}*/

export function useVoiceRoom(socket: Socket | null) {
    const { settings } = useSettings();

    const roomRef = useRef<Room | null>(null);
    const [participants, setParticipants] = useState<RemoteParticipant[]>([]);
    const [joinedTarget, setJoinedTarget] = useState<VoiceTarget | null>(null);
    const [isMuted, setIsMuted] = useState(false);
    const [isCameraEnabled, setIsCameraEnabled] = useState(false);
    const [micMode, setMicModeState] = useState<MicMode>(
        settings.pushToTalk ? "ptt" : "voice"
    );
    const [isTalking, setIsTalking] = useState(false);
    const audioElsRef = useRef<Map<string, HTMLAudioElement>>(new Map());
    const krispFilterRef = useRef<unknown>(null);
    const micModeRef = useRef<MicMode>(micMode);
    // Guarda a versão mais recente das definições sem forçar os callbacks
    // (joinVoiceChannel, toggleMute, etc.) a serem recriados a cada mudança.
    const settingsRef = useRef(settings);
    // Evita que dois cliques/chamadas seguidas a joinVoiceChannel abram duas
    // ligações LiveKit em paralelo com a mesma identity (causa DUPLICATE_IDENTITY).
    const isJoiningRef = useRef(false);

    useEffect(() => {
        settingsRef.current = settings;
    }, [settings]);

    useEffect(() => {
        micModeRef.current = micMode;
    }, [micMode]);

    const leaveVoiceChannel = useCallback(() => {
        audioElsRef.current.forEach((el) => el.remove());
        audioElsRef.current.clear();
        roomRef.current?.removeAllListeners();
        roomRef.current?.disconnect();
        roomRef.current = null;
        krispFilterRef.current = null;
        setParticipants([]);
        setJoinedTarget(null);
        setIsMuted(false);
        setIsCameraEnabled(false);
        setIsTalking(false);
    }, []);

    const joinVoiceChannel = useCallback(
        async (target: VoiceTarget) => {
            if (!socket || isJoiningRef.current) return;
            isJoiningRef.current = true;

            if (roomRef.current) {
                roomRef.current.disconnect();
                roomRef.current.removeAllListeners();
                roomRef.current = null;
            }

            const s = settingsRef.current;

            // O modo (voz contínua vs push-to-talk) segue a definição guardada
            // sempre que entramos num novo canal.
            const initialMode: MicMode = s.pushToTalk ? "ptt" : "voice";
            setMicModeState(initialMode);
            micModeRef.current = initialMode;

            socket.emit("voice:get-token", { target });
            socket.once("voice:token", async ({ token }: { token: string; roomKey?: string }) => {
                const room = new Room();
                roomRef.current = room;

                const updateParticipants = () => {
                    setParticipants([...room.remoteParticipants.values()]);
                };

                const handleTrackSubscribed = (
                    track: RemoteTrack,
                    publication: RemoteTrackPublication,
                    participant: RemoteParticipant
                ) => {
                    if (track.kind === Track.Kind.Audio) {
                        const audioEl = track.attach();
                        audioEl.dataset.participantSid = participant.sid;
                        audioEl.autoplay = true;
                        // Volume de saída definido pelo utilizador (0-100 -> 0-1)
                        audioEl.volume = settingsRef.current.outputVolume / 100;
                        document.body.appendChild(audioEl);
                        audioElsRef.current.set(publication.trackSid, audioEl);
                    }
                    updateParticipants();
                };

                const handleTrackUnsubscribed = (
                    track: RemoteTrack,
                    publication: RemoteTrackPublication
                ) => {
                    if (track.kind === Track.Kind.Audio) {
                        track.detach().forEach((el) => el.remove());
                        audioElsRef.current.delete(publication.trackSid);
                    }
                    updateParticipants();
                };

                const handleLocalTrackPublished = async (trackPublication: LocalTrackPublication) => {
                    if (
                        trackPublication.source === Track.Source.Microphone &&
                        trackPublication.track instanceof LocalAudioTrack
                    ) {
                        if (!settingsRef.current.noiseSuppression) return;
                        const { KrispNoiseFilter, isKrispNoiseFilterSupported } = await import("@livekit/krisp-noise-filter");
                        if (!isKrispNoiseFilterSupported()) {
                            console.warn("Krisp não suportado neste browser, a usar noiseSuppression nativo");
                            return;
                        }
                        try {
                            const krisp = KrispNoiseFilter();
                            krispFilterRef.current = krisp;
                            await trackPublication.track.setProcessor(krisp);
                        } catch (e) {
                            console.warn("Não foi possível ativar o Krisp:", e);
                        }
                    }
                };

                room.on(RoomEvent.ParticipantConnected, updateParticipants);
                room.on(RoomEvent.ParticipantDisconnected, updateParticipants);
                room.on(RoomEvent.TrackSubscribed, handleTrackSubscribed);
                room.on(RoomEvent.TrackUnsubscribed, handleTrackUnsubscribed);
                room.on(RoomEvent.TrackMuted, updateParticipants);
                room.on(RoomEvent.TrackUnmuted, updateParticipants);
                room.on(RoomEvent.LocalTrackPublished, handleLocalTrackPublished);
                room.on(RoomEvent.Disconnected, () => {
                    leaveVoiceChannel();
                });

                try {
                    await room.connect(process.env.NEXT_PUBLIC_LIVEKIT_URL!, token);
                    const startEnabled = micModeRef.current === "voice";

                    await room.localParticipant.setMicrophoneEnabled(startEnabled, {
                        // deviceId real escolhido nas Configurações; omitido (undefined)
                        // deixa o browser usar o predefinido do sistema.
                        deviceId: s.micDeviceId || undefined,
                        echoCancellation: true,
                        noiseSuppression: s.noiseSuppression,
                        autoGainControl: true,
                    });

                    setIsMuted(!startEnabled);
                    setJoinedTarget(target);
                    updateParticipants();
                } catch (err) {
                    console.error("Erro ao conectar à voice room:", err);
                } finally {
                    isJoiningRef.current = false;
                }
            });
        },
        [socket, leaveVoiceChannel]
    );

    const toggleMute = useCallback(async () => {
        const room = roomRef.current;
        if (!room) return;
        const currentlyEnabled = room.localParticipant.isMicrophoneEnabled;
        try {
            await room.localParticipant.setMicrophoneEnabled(!currentlyEnabled);
            setIsMuted(currentlyEnabled);
        } catch (err) {
            console.error("Erro ao mutar/desmutar:", err);
        }
    }, []);

    const toggleCamera = useCallback(async () => {
        const room = roomRef.current;
        if (!room) return;
        const enabled = room.localParticipant.isCameraEnabled;
        try {
            await room.localParticipant.setCameraEnabled(!enabled, {
                deviceId: settingsRef.current.cameraDeviceId || undefined,
            });
            setIsCameraEnabled(!enabled);
        } catch (err) {
            console.error("Erro ao ligar/desligar câmara:", err);
        }
    }, []);

    const startTalking = useCallback(async () => {
        const room = roomRef.current;
        if (!room || micModeRef.current !== "ptt") return;
        try {
            await room.localParticipant.setMicrophoneEnabled(true);
            setIsTalking(true);
            setIsMuted(false);
        } catch (err) {
            console.error("Erro ao ativar PTT:", err);
        }
    }, []);

    const stopTalking = useCallback(async () => {
        const room = roomRef.current;
        if (!room || micModeRef.current !== "ptt") return;
        try {
            await room.localParticipant.setMicrophoneEnabled(false);
            setIsTalking(false);
            setIsMuted(true);
        } catch (err) {
            console.error("Erro ao desativar PTT:", err);
        }
    }, []);

    const setMicMode = useCallback(async (mode: MicMode) => {
        setMicModeState(mode);
        micModeRef.current = mode;
        const room = roomRef.current;
        if (!room) return;
        try {
            await room.localParticipant.setMicrophoneEnabled(mode === "voice");
            setIsMuted(mode === "ptt");
            setIsTalking(false);
        } catch (err) {
            console.error("Erro ao trocar modo de microfone:", err);
        }
    }, []);

    // Reage a mudanças feitas na página de Configurações ENQUANTO já
    // estamos numa chamada, sem precisar de reentrar no canal.

    // 1) Alternar Voz Contínua <-> Push-to-Talk em tempo real
    useEffect(() => {
        if (!joinedTarget) return;
        const wantsPtt = settings.pushToTalk;
        const isPtt = micModeRef.current === "ptt";
        if (wantsPtt !== isPtt) {
            setMicMode(wantsPtt ? "ptt" : "voice");
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [settings.pushToTalk, joinedTarget]);

    // 2) Trocar de microfone em tempo real
    useEffect(() => {
        const room = roomRef.current;
        if (!room || !joinedTarget) return;
        room.switchActiveDevice("audioinput", settings.micDeviceId || "default").catch(
            (err) => console.error("Erro ao trocar de microfone:", err)
        );
    }, [settings.micDeviceId, joinedTarget]);

    // 3) Ligar/desligar a supressão de ruído (Krisp) em tempo real
    useEffect(() => {
        const room = roomRef.current;
        const micPub = room?.localParticipant.getTrackPublication(Track.Source.Microphone);
        const track = micPub?.track;
        if (!track || !(track instanceof LocalAudioTrack)) return;

        (async () => {
            try {
                const { KrispNoiseFilter, isKrispNoiseFilterSupported } = await import("@livekit/krisp-noise-filter");
                if (settings.noiseSuppression && isKrispNoiseFilterSupported()) {
                    const krisp = KrispNoiseFilter();
                    krispFilterRef.current = krisp;
                    await track.setProcessor(krisp);
                } else if (!settings.noiseSuppression && krispFilterRef.current) {
                    await track.stopProcessor();
                    krispFilterRef.current = null;
                }
            } catch (err) {
                console.warn("Erro ao alternar supressão de ruído:", err);
            }
        })();
    }, [settings.noiseSuppression, joinedTarget]);

    // 4) Volume de saída dos participantes remotos em tempo real
    useEffect(() => {
        const vol = settings.outputVolume / 100;
        audioElsRef.current.forEach((el) => (el.volume = vol));
    }, [settings.outputVolume]);

    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            if (
                e.code === settingsRef.current.pttKeyCode &&
                !e.repeat &&
                joinedTarget &&
                micModeRef.current === "ptt"
            ) {
                e.preventDefault();
                startTalking();
            }
        }
        function handleKeyUp(e: KeyboardEvent) {
            if (
                e.code === settingsRef.current.pttKeyCode &&
                joinedTarget &&
                micModeRef.current === "ptt"
            ) {
                stopTalking();
            }
        }
        function handleBlur() {
            if (micModeRef.current === "ptt") stopTalking();
        }
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);
        window.addEventListener("blur", handleBlur);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
            window.removeEventListener("blur", handleBlur);
        };
    }, [joinedTarget, startTalking, stopTalking]);

    // erro de voz — registado uma única vez, não a cada join
    useEffect(() => {
        if (!socket) return;
        const handleCallError = ({ message }: { message: string }) => {
            console.error("Voice error:", message);
            // Sem isto, um join que falhe no backend (ex: sem permissão)
            // deixava isJoiningRef bloqueado para sempre.
            isJoiningRef.current = false;
        };
        socket.on("call:error", handleCallError);
        return () => {
            socket.off("call:error", handleCallError);
        };
    }, [socket]);

    useEffect(() => {
        return () => {
            leaveVoiceChannel();
        };
    }, [leaveVoiceChannel]);

    // eslint-disable-next-line react-hooks/refs
    return {
        joinVoiceChannel,
        leaveVoiceChannel,
        toggleMute,
        toggleCamera,
        participants,
        joinedTarget,
        isMuted,
        isCameraEnabled,
        micMode,
        setMicMode,
        isTalking,
        startTalking,
        stopTalking,
        // eslint-disable-next-line react-hooks/refs
        localParticipant: roomRef.current?.localParticipant ?? null,
    };
}