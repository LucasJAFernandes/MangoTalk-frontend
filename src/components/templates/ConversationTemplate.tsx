import { InputBox } from "@/components/organisms/InputBox";
import { DetailsContact } from "@/components/organisms/DetailsContact";
import { MessageList } from "../organisms/MessageList";
import { ChatHeader } from "../molecules/ChatHeader";
import type { Contact } from "@/types/contact.types";
import type { ChatMessage } from "@/types/chat.types";

export function ConversationTemplate({
    activeContact,
    showProfile,
    messages,
    currentUserId,
    isLoadingMore,
    hasMore,
    topSentinelRef,
    scrollContainerRef,
    messagesEndRef,
    onAcceptInvite,
    onSend,
    messageInput,
    setMessageInput,
}: {
    activeContact?: Contact & { avatar?: React.ReactNode };
    isInThisCall: boolean;
    onToggleCall: () => void;
    showProfile: boolean;
    onToggleProfile: () => void;
    messages: ChatMessage[];
    currentUserId?: string;
    isLoadingMore: boolean;
    hasMore: boolean;
    topSentinelRef: React.RefObject<HTMLDivElement>;
    scrollContainerRef: React.RefObject<HTMLDivElement>;
    messagesEndRef: React.RefObject<HTMLDivElement>;
    onAcceptInvite: (serverId: string) => void;
    onSend: (payload: { content: string; images: File[]; gifs: string[] }) => void;
    messageInput: string;
    setMessageInput: (v: string) => void;
}) {
    return (
        <div className="flex flex-1 min-h-0 overflow-hidden">
            <div className="flex flex-col flex-1 min-w-0 min-h-0 bg-[#faf7f2] dark:bg-[#181818]">
                <ChatHeader userName={""} onBackClick={function (): void {
                    throw new Error("Function not implemented.");
                }} />
                <MessageList
                    ref={scrollContainerRef}
                    messages={messages}
                    currentUserId={currentUserId}
                    activeContact={activeContact}
                    isLoadingMore={isLoadingMore}
                    hasMore={hasMore}
                    topSentinelRef={topSentinelRef}
                    messagesEndRef={messagesEndRef}
                    onAcceptInvite={onAcceptInvite}
                />

                <div className="shrink-0 border-t border-[#ede9e0] dark:border-zinc-700">
                    <InputBox onSend={onSend} messageInput={messageInput} setMessageInput={setMessageInput} />
                </div>
            </div>

            {showProfile && activeContact && <DetailsContact activeContact={activeContact} />}
        </div>
    );
}