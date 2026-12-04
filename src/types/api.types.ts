import type { ChatMessage } from "@/types/chat.types";
import type { Contact } from "@/types/contact.types";
import type { DashboardData, ServerMember } from "@/types/dashboard.types";
import type { Friend, PendingFriendRequest, SentFriendRequest } from "@/types/friends";
import type { ActivityItem } from "@/types/notifications.types";
import type { Channel, Member } from "@/types/server.types";

export interface AuthApiResponse {
    status?: string;
    message?: string;
}

export interface FriendsPageData {
    friends: Friend[];
    sent: SentFriendRequest[];
    pending: PendingFriendRequest[];
}

export interface FriendsSearchData {
    data: Friend[];
    pagination: {
        hasNext: boolean;
        totalPages: number;
    };
}

export interface ConversationValidationData {
    conversationId: string | null;
}

export interface ConversationsData {
    conversations: Contact[];
}

export interface ConversationMessagesData {
    conversation: Contact;
    messages: ChatMessage[];
    nextCursor: string | null;
}

export type ServerListData = ServerMember[] & { hasNext?: boolean };

export interface ServerRoomData {
    id: string;
    name: string;
    icon_url: string | null;
    channels: Channel[];
    members: Member[];
}

export interface ServerChannelData {
    messages: ChatMessage[];
}

export interface ImageUploadData {
    urls: string[];
}

export interface ProfileUpdateData {
    name?: string;
    username?: string;
    avatar_url?: string;
}

export interface NotificationsData {
    notifications: ActivityItem[];
}

export type DashboardResponseData = DashboardData;