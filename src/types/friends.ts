export type FriendTab = "Todos" | "Online" | "Recentes" | "Bloqueados";

export interface FriendUser {
    avatar_url: string;
    id: string;
    name: string;
}

export interface Friend {
    friendshipId: string;
    id?: string;
    since: string;
    user: FriendUser;
}

export interface SentFriendRequest {
    id: string;
    receiver: FriendUser;
}

export interface PendingFriendRequest {
    friendshipId: string;
    id: string;
    sender: FriendUser;
    since: string;
}

export interface FriendRequestReceivedEvent {
    requestId: string;
    sender: FriendUser;
    createdAt: string;
}

export interface FriendRequestSentEvent {
    request: { id: string };
    receiver: FriendUser;
}

export interface FriendAcceptedEvent {
    requestId: string;
    senderId: string;
    receiverId: string;
    otherUser?: FriendUser;
    since: string;
}

export interface FriendRequestIdEvent {
    requestId: string;
}

export interface FriendBlockedEvent {
    by: string;
    self?: boolean;
}

export interface FriendRemovedEvent {
    friendId: string;
}

export interface FriendErrorEvent {
    message: string;
}