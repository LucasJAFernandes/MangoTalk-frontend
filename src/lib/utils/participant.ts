import { Participant } from "livekit-client";

export const AVATAR_RAMPS = [
    "bg-orange-100 text-orange-800",
    "bg-violet-100 text-violet-800",
    "bg-blue-100 text-blue-800",
    "bg-green-100 text-green-800",
    "bg-amber-100 text-amber-800",
    "bg-teal-100 text-teal-800",
    "bg-pink-100 text-pink-800",
];

export const getColorForParticipant = (identity: string) => {
    let hash = 0;
    for (let i = 0; i < identity.length; i++) {
        hash = (hash * 31 + identity.charCodeAt(i)) % AVATAR_RAMPS.length;
    }
    return AVATAR_RAMPS[hash];
};

export const getParticipantAvatar = (participant: Participant): string | null => {
    if (!participant.metadata) return null;
    try {
        const parsed = JSON.parse(participant.metadata);
        return parsed.avatar_url ?? null;
    } catch {
        return null;
    }
};

export const getInitials = (name: string): string => {
    return name?.charAt(0)?.toUpperCase() ?? "?";
};

export const getLabelForTarget = (target: {
    type: "server-channel" | "direct";
    channelId?: string;
    conversationId?: string;
}) => {
    return target.type === "server-channel" ? "Canal de voz" : "Chamada";
};