"use client";

import { getConversationValidationAction } from "@/app/actions/conversations";
import { getFriendsPageAction } from "@/app/actions/user";
import { FriendsTemplate } from "@/components/templates/FriendsTemplate";
import { useUser } from "@/contexts/UserContext";
import { useFriends } from "@/hooks/useFriends";
import type {
    Friend,
    FriendAcceptedEvent,
    FriendBlockedEvent,
    FriendErrorEvent,
    FriendRemovedEvent,
    FriendRequestIdEvent,
    FriendRequestReceivedEvent,
    FriendRequestSentEvent,
    FriendTab,
    PendingFriendRequest,
    SentFriendRequest,
} from "@/types/friends";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export default function FriendsPage() {
    const user = useUser();
    const router = useRouter();
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<FriendTab>("Todos");
    const [search, setSearch] = useState("");
    const [friends, setFriends] = useState<Friend[]>([]);
    const [sent, setSent] = useState<SentFriendRequest[]>([]);
    const [pending, setPending] = useState<PendingFriendRequest[]>([]);

    useEffect(() => {
        getFriendsPageAction().then((response) => {
            if (response.success && response.data) {
                setFriends(response.data.friends);
                setSent(response.data.sent);
                setPending(response.data.pending);
            }
        }).catch((error) => console.error("Erro ao carregar amigos:", error));
    }, []);

    const onRequestReceived = useCallback((payload: FriendRequestReceivedEvent) => {
        setPending((current) => current.some((item) => item.friendshipId === payload.requestId) ? current : [...current, { friendshipId: payload.requestId, id: payload.requestId, sender: payload.sender, since: payload.createdAt }]);
    }, []);
    const onRequestSent = useCallback((payload: FriendRequestSentEvent) => {
        setSent((current) => current.some((item) => item.id === payload.request.id) ? current : [...current, { id: payload.request.id, receiver: payload.receiver }]);
    }, []);
    const onAccepted = useCallback((payload: FriendAcceptedEvent) => {
        const otherId = payload.senderId === user?.user_id ? payload.receiverId : payload.senderId;
        setSent((current) => current.filter((item) => item.id !== payload.requestId));
        setPending((current) => current.filter((item) => item.friendshipId !== payload.requestId));
        if (otherId) setFriends((current) => current.some((item) => item.user.id === otherId) ? current : [...current, { friendshipId: payload.requestId, since: payload.since, user: payload.otherUser ?? { id: otherId, name: "…", avatar_url: "" } }]);
    }, [user?.user_id]);
    const onDeclined = useCallback((payload: FriendRequestIdEvent) => { setSent((current) => current.filter((item) => item.id !== payload.requestId)); setPending((current) => current.filter((item) => item.friendshipId !== payload.requestId)); }, []);
    const onCancelled = useCallback((payload: FriendRequestIdEvent) => { setPending((current) => current.filter((item) => item.friendshipId !== payload.requestId)); setSent((current) => current.filter((item) => item.id !== payload.requestId)); }, []);
    const onBlocked = useCallback((payload: FriendBlockedEvent) => { setFriends((current) => current.filter((item) => item.user.id !== payload.by)); setSent((current) => current.filter((item) => item.receiver.id !== payload.by)); setPending((current) => current.filter((item) => item.sender.id !== payload.by)); }, []);
    const onRemoved = useCallback((payload: FriendRemovedEvent) => setFriends((current) => current.filter((item) => item.user.id !== payload.friendId)), []);
    const onError = useCallback((payload: FriendErrorEvent) => console.error("Erro de amizade:", payload.message), []);
    const { sendRequest, acceptRequest, declineRequest, cancelRequest, blockUser, removeFriend } = useFriends({ onRequestReceived, onRequestSent, onAccepted, onDeclined, onCancelled, onBlocked, onRemoved, onError });

    const filteredFriends = friends.filter((friend) => friend.user.name.toLowerCase().includes(search.toLowerCase()));
    const openConversation = async (userId: string) => {
        const response = await getConversationValidationAction(userId);
        if (response.success && response.data) router.push(`/dashboard/messages/${response.data.conversationId}`);
    };

    return <FriendsTemplate sent={sent} pending={pending} filteredFriends={filteredFriends} activeTab={activeTab} search={search} openMenu={openMenu} onTabChange={setActiveTab} onSearchChange={setSearch} onSendRequest={() => search && sendRequest(search)} onOpenConversation={openConversation} onToggleMenu={(id) => setOpenMenu(openMenu === id ? null : id)} onBlock={blockUser} onRemove={removeFriend} onCancelRequest={cancelRequest} onAcceptRequest={acceptRequest} onDeclineRequest={declineRequest} />;
}