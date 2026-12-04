
export type Channel = { id: string; name: string; type: "text" | "voice"; unread?: number; members?: number; maxMembers?: number };
export type Member = { id: string; name: string; avatar: string; avatarColor: string; role?: "admin" | "mod"; online: boolean };
export type ChatMessage = {
    id: string; author: string; authorColor: string; avatar: string;
    time: string; lines: string[]; reactions?: { emoji: string; count: number }[];
    channelMention?: string; isBot?: boolean;
};