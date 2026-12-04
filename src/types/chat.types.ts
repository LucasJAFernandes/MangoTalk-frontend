export interface Attachment {
    id: string;
    file?: File;
    preview: string;
    type: 'image' | 'gif';
    url?: string;
}

export interface SelectedImage {
    file: File;
    preview: string;
}

export interface SelectedGif {
    url: string;
    id: string;
}

export interface SendMessageData {
    content: string;
    images: File[];
    gifs: string[];
}

export interface ChatMessage {
    id: string;
    channelId?: string;
    content: string;
    type: "text" | "image" | "voice" | "invite";
    images: string[];
    gifs: string[];
    users: {
        avatar_url: string;
        id: string;
        name: string;
    };
    createdAt: string;
    updatedAt?: string;
    server?: {
        id: string;
        used: boolean;
        expires_at: string;
        server: {
            id: string;
            name: string;
            icon_url: string;
        };
    };
}

export interface ChatTypingUser {
    userId: string;
    name: string;
}

export interface ChatMessageEditedEvent {
    messageId: string;
    content: string;
    updatedAt?: string;
}

export interface ChatMessageDeletedEvent {
    messageId: string;
}