
export interface User {
    id: string;
    name: string;
    avatar_url: string | null;
}

export type MessageSender = User;

export interface LastMessage {
    id: string;
    content: string;
    created_at: string;
    is_mine: boolean;
    sender: MessageSender;
    server_convite?: string;
}
export interface ServerMember {
    id: string;
    name: string;
    description: string | null;
    icon_url: string | null;
    invite_code: string | null;
    owner_id: string;
    role: 'owner' | 'admin' | 'member';
    joined_at: string;
    last_message: LastMessage | null;
    last_activity: string;
}

export interface DMParticipant {
    id: string;
    name: string;
    avatar_url: string | null;
    status?: 'online' | 'offline' | 'idle' | 'dnd';
}
export interface Conversation {
    id: string;
    type: 'direct' | 'group';
    name: string | null;
    avatar_url: string | null;
    participants: DMParticipant[];
    last_message: LastMessage | null;
    last_activity: string | null;
}

export interface ActivityFeedItem {
    conversation_id: string;
    id: string;
    type: Conversation["type"];
    server_convite?: string;
    avatar_url: string | null;
    from_name: string;
    conversation_name: string;
    content: string;
    created_at: string;
    is_mine: boolean;
}
export interface NotificationActivity {
    id: string;
    kind: 'notification';
    type: string;
    read: boolean;
    created_at: string;
    payload: {
        from_name: string;
        from_user_id: string;
    };
}

export interface FriendRequestActivity {
    id: string;
    kind: 'friend_request';
    read: boolean;
    created_at: string;
    payload: {
        friendship_id?: string;
        from_user_id: string;
        from_name: string;
        from_avatar?: string | null;
    };
}

export interface DMMessageActivity {
    id: string;
    kind: 'dm_message';
    read: boolean;
    created_at: string;
    payload: {
        channel_id: string;
        from_name: string;
        from_avatar: string | null;
        preview: string;
    };
}

export type Activity = NotificationActivity | FriendRequestActivity | DMMessageActivity;

export interface DashboardCounts {
    unread_notifications: number;
    pending_friend_requests: number;
    total_servers: number;
    total_friends: number;
}

export interface DashboardData {
    recent_servers: ServerMember[];
    conversations: Conversation[];
    counts: DashboardCounts;
    online_friends?: DMParticipant[];
}