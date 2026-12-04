import type { Conversation } from "@/types/dashboard.types";

export type NotificationKind = 'notification' | 'friend_request' | 'dm_message';
export type NotificationType = 'friend_request' | 'mention' | 'server_invite' | 'message' | 'dm';

export interface FriendRequestPayload {
    from_name: string;
    from_user_id: string;
    from_avatar?: string | null;
    friendship_id?: string;
}

export interface MentionPayload {
    from_name: string;
    from_user_id: string;
    channel_id: string;
    channel_name: string;
    server_id: string;
    server_name: string;
    message_preview: string;
}

export interface ServerInvitePayload {
    from_name: string;
    from_user_id: string;
    server_id: string;
    server_name: string;
    invite_code: string;
}

export interface DMMessagePayload {
    channel_id: string;
    from_name: string;
    from_user_id: string;
    from_avatar: string | null;
    preview: string;
    message_id: string;
}

export interface MessagePayload {
    from_name: string;
    from_user_id: string;
    channel_id: string;
    channel_name: string;
    server_id?: string;
    server_name?: string;
    message_preview: string;
}

export interface GenericNotificationPayload {
    [key: string]: unknown;
}

export type NotificationPayload =
    | FriendRequestPayload
    | MentionPayload
    | ServerInvitePayload
    | DMMessagePayload
    | MessagePayload
    | GenericNotificationPayload;
export interface NotificationItem {
    id: string;
    kind: 'notification';
    type: NotificationType | string;
    read: boolean;
    created_at: string;
    payload: NotificationPayload;
}
export interface FriendRequestItem {
    id: string;
    kind: 'friend_request';
    read: boolean;
    created_at: string;
    payload: FriendRequestPayload;
}
export interface DMMessageItem {
    id: string;
    kind: 'dm_message';
    read: boolean;
    created_at: string;
    payload: DMMessagePayload;
}
export type ActivityItem = NotificationItem | FriendRequestItem | DMMessageItem;
export function isFriendRequestNotification(item: ActivityItem): item is NotificationItem & { payload: FriendRequestPayload } {
    return item.kind === 'notification' && item.type === 'friend_request';
}

export function isFriendRequestItem(item: ActivityItem): item is FriendRequestItem {
    return item.kind === 'friend_request';
}

export function isDMMessageItem(item: ActivityItem): item is DMMessageItem {
    return item.kind === 'dm_message';
}

export function isMentionNotification(item: ActivityItem): item is NotificationItem & { payload: MentionPayload } {
    return item.kind === 'notification' && item.type === 'mention';
}

export function isServerInviteNotification(item: ActivityItem): item is NotificationItem & { payload: ServerInvitePayload } {
    return item.kind === 'notification' && item.type === 'server_invite';
}

export interface ActivityCardProps {
    activities?: ActivityItem[];
    recentDMs?: Conversation[];
    onAcceptFriend?: (userId: string, friendshipId?: string) => void;
    onRejectFriend?: (userId: string, friendshipId?: string) => void;
    onMarkAsRead?: (id: string) => void;
    onMessageClick?: (channelId: string) => void;
    maxItems?: number;
}
