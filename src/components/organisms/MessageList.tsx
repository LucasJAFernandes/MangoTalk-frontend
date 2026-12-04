import { forwardRef } from "react";
import { MessageItem } from "./MessageItem";
import { Loader2 } from "lucide-react";
import type { ChatMessage } from "@/types/chat.types";

interface MessageListProps {
  messages: ChatMessage[];
  currentUserId?: string;
  activeContact?: { avatar?: React.ReactNode };
  isLoadingMore: boolean;
  hasMore: boolean;
  topSentinelRef: React.RefObject<HTMLDivElement>;
  messagesEndRef: React.RefObject<HTMLDivElement>;
  onAcceptInvite: (serverId: string) => void;
}

export const MessageList = forwardRef<HTMLDivElement, MessageListProps>(
  (
    {
      messages,
      currentUserId,
      activeContact,
      isLoadingMore,
      hasMore,
      topSentinelRef,
      messagesEndRef,
      onAcceptInvite,
    },
    scrollContainerRef,
  ) => {
    return (
      <div
        ref={scrollContainerRef}
        style={{ overflowAnchor: "none" }}
        className="flex-1 min-h-0 overflow-y-auto px-6 py-5 flex flex-col gap-2"
      >
        <div ref={topSentinelRef} style={{ height: 1 }} />

        {isLoadingMore && (
          <div className="flex items-center justify-center py-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#9a8f80] dark:text-zinc-500" />
          </div>
        )}
        {!hasMore && (
          <div className="flex items-center justify-center my-2">
            <span className="text-[12px] font-semibold text-[#9a8f80] dark:text-zinc-500 bg-[#ede9e0] dark:bg-zinc-700/50 px-3 py-1 rounded-full">
              Foi aqui que a conversa começou
            </span>
          </div>
        )}

        {messages.map((msg) => (
          <MessageItem
            key={msg.id}
            message={msg}
            isOwnMessage={msg.users.id === currentUserId}
            contactAvatar={activeContact?.avatar}
            onAcceptInvite={onAcceptInvite}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>
    );
  },
);

MessageList.displayName = "MessageList";
