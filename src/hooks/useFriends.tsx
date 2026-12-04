"use client";

import { useEffect } from "react";
import { useSocket } from "@/contexts/SocketContext";
import type {
    FriendAcceptedEvent,
    FriendBlockedEvent,
    FriendErrorEvent,
    FriendRemovedEvent,
    FriendRequestIdEvent,
    FriendRequestReceivedEvent,
    FriendRequestSentEvent,
} from "@/types/friends";

export interface UseFriendsHandlers {
    onRequestReceived?: (payload: FriendRequestReceivedEvent) => void;
    onRequestSent?: (payload: FriendRequestSentEvent) => void;
    onAccepted?: (payload: FriendAcceptedEvent) => void;
    onDeclined?: (payload: FriendRequestIdEvent) => void;
    onCancelled?: (payload: FriendRequestIdEvent) => void;
    onBlocked?: (payload: FriendBlockedEvent) => void;
    onRemoved?: (payload: FriendRemovedEvent) => void;
    onError?: (payload: FriendErrorEvent) => void;
}

export function useFriends(handlers: UseFriendsHandlers = {}) {
    const { socket } = useSocket();

    useEffect(() => {
        if (!socket) return;

        const onReceived = (payload: FriendRequestReceivedEvent) => handlers.onRequestReceived?.(payload);
        const onSent = (payload: FriendRequestSentEvent) => handlers.onRequestSent?.(payload);
        const onAccepted = (payload: FriendAcceptedEvent) => handlers.onAccepted?.(payload);
        const onDeclined = (payload: FriendRequestIdEvent) => handlers.onDeclined?.(payload);
        const onCancelled = (payload: FriendRequestIdEvent) => handlers.onCancelled?.(payload);
        const onBlocked = (payload: FriendBlockedEvent) => handlers.onBlocked?.(payload);
        const onRemoved = (payload: FriendRemovedEvent) => handlers.onRemoved?.(payload);
        const onError = (payload: FriendErrorEvent) => handlers.onError?.(payload);

        socket.on("friend:request-received", onReceived);
        socket.on("friend:request-sent", onSent);
        socket.on("friend:accepted", onAccepted);
        socket.on("friend:declined", onDeclined);
        socket.on("friend:cancelled", onCancelled);
        socket.on("friend:blocked", onBlocked);
        socket.on("friend:removed", onRemoved);
        socket.on("friend:error", onError);

        return () => {
            socket.off("friend:request-received", onReceived);
            socket.off("friend:request-sent", onSent);
            socket.off("friend:accepted", onAccepted);
            socket.off("friend:declined", onDeclined);
            socket.off("friend:cancelled", onCancelled);
            socket.off("friend:blocked", onBlocked);
            socket.off("friend:removed", onRemoved);
            socket.off("friend:error", onError);
        };
    }, [socket, handlers]);

    const sendRequest = (name: string) => socket?.emit("friend:request", { name });
    const acceptRequest = (requestId: string) => socket?.emit("friend:accept", { requestId });
    const declineRequest = (requestId: string) => socket?.emit("friend:decline", { requestId });
    const cancelRequest = (requestId: string) => socket?.emit("friend:cancel", { requestId });
    const blockUser = (targetId: string) => socket?.emit("friend:block", { targetId });
    const removeFriend = (friendId: string) => socket?.emit("friend:remove", { friendId });

    return { sendRequest, acceptRequest, declineRequest, cancelRequest, blockUser, removeFriend };
}