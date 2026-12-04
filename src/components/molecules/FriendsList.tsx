"use client";

import { LoadingSpinner } from "@/components/atoms/LoadingSpinner";
import { FriendItem } from "@/components/atoms/FriendItem";
import { Friend } from "@/types/friends";

interface FriendsListProps {
  friends: Friend[];
  selectedFriendId: string | null;
  loading: boolean;
  searchQuery: string;
  onSelectFriend: (friend: Friend) => void;
}

export function FriendsList({
  friends,
  selectedFriendId,
  loading,
  searchQuery,
  onSelectFriend,
}: FriendsListProps) {
  return (
    <div className="px-6 py-4 space-y-5 max-h-[70vh] overflow-y-auto">
      {loading ? (
        <LoadingSpinner />
      ) : friends.length === 0 ? (
        <p className="text-center text-sm text-[#9a8f80] py-8">
            {!!searchQuery ? "Nenhum amigo encontrado." : "Não tens amigos ainda."}
        </p>
      ) : (
        friends.map((friend) => (
          <FriendItem
            key={friend.friendshipId}
            name={friend.user.name}
            avatarUrl={friend.user.avatar_url}
            isSelected={selectedFriendId === friend.friendshipId}
            onClick={() => onSelectFriend(friend)}
          />
        ))
      )}
    </div>
  );
}
