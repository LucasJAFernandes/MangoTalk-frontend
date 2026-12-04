"use client";

import { LoadingSpinner } from "@/components/atoms/LoadingSpinner";
import { EmptyGroupMessage } from "@/components/atoms/EmptyGroupMessage";
import { GroupFriendItem } from "@/components/atoms/GroupFriendItem";
import { SearchGroupInput } from "@/components/atoms/SearchGroupInput";
import { Friend } from "@/types/friends";

interface GroupFriendsSelectionProps {
  friends: Friend[];
  selectedFriends: Friend[];
  searchQuery: string;
  loading: boolean;
  onSearchChange: (query: string) => void;
  onFriendToggle: (friend: Friend) => void;
}

export function GroupFriendsSelection({
  friends,
  selectedFriends,
  searchQuery,
  loading,
  onSearchChange,
  onFriendToggle,
}: GroupFriendsSelectionProps) {
  return (
    <div className="space-y-5">
      <SearchGroupInput value={searchQuery} onChange={onSearchChange} />

      <div className="space-y-1">
        {loading ? (
          <LoadingSpinner />
        ) : friends.length === 0 ? (
          <EmptyGroupMessage hasSearch={!!searchQuery} />
        ) : (
          friends.map((friend) => {
            const isSelected = selectedFriends.some(
              (f) => f.friendshipId === friend.friendshipId
            );
            return (
              <GroupFriendItem
                key={friend.friendshipId}
                name={friend.user.name}
                avatarUrl={friend.user.avatar_url}
                isSelected={isSelected}
                onClick={() => onFriendToggle(friend)}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
