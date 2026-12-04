"use client";

import { LoadingSpinner } from "@/components/atoms/LoadingSpinner";
import { InviteEmptyMessage } from "@/components/atoms/InviteEmptyMessage";
import { FriendInviteItem } from "@/components/atoms/FriendInviteItem";
import { Friend } from "@/types/friends";

interface InviteFriendsListProps {
  friends: Friend[];
  selectedIds: Set<string>;
  loading: boolean;
  onFriendToggle: (userId: string) => void;
}

export function InviteFriendsList({
  friends,
  selectedIds,
  loading,
  onFriendToggle,
}: InviteFriendsListProps) {
  return (
    <div className="px-6 py-4 space-y-2 max-h-[55vh] overflow-y-auto">
      {loading ? (
        <LoadingSpinner />
      ) : friends.length === 0 ? (
        <InviteEmptyMessage />
      ) : (
        friends.map((friend) => (
          <FriendInviteItem
            key={friend.friendshipId}
            name={friend.user.name}
            avatarUrl={friend.user.avatar_url}
            isSelected={selectedIds.has(friend.user.id)}
            onClick={() => onFriendToggle(friend.user.id)}
          />
        ))
      )}
    </div>
  );
}
