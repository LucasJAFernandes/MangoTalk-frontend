import { MessageImageGrid } from "../molecules/MessageImageGrid";
import { MessageGifGrid } from "../molecules/MessageGifGrid";
import { InviteCard } from "../molecules/InviteCard";
import { formatMessageDate } from "@/lib/utils";
import { SafeMarkdown } from "@/components/molecules/SafeMarkdown";
import type { ChatMessage } from "@/types/chat.types";

export function MessageItem({
    message,
    isOwnMessage,
    contactAvatar,
    onAcceptInvite,
}: {
    message: ChatMessage;
    isOwnMessage: boolean;
    contactAvatar?: React.ReactNode;
    onAcceptInvite: (serverId: string) => void;
}) {
    const inviteServer = message.server;

    return (
        <div className={`flex items-end gap-2 ${isOwnMessage ? "flex-row-reverse" : "flex-row"}`}>
            {!isOwnMessage && contactAvatar && (
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mb-1">
                    {contactAvatar}
                </div>
            )}

            <div className={`flex flex-col ${isOwnMessage ? "items-end" : "items-start"} max-w-[65%]`}>
                <MessageImageGrid images={message.images} />
                <MessageGifGrid gifs={message.gifs} />

                {message.type === "invite" && inviteServer ? (
                    <InviteCard
                        server={inviteServer}
                        isOwnMessage={isOwnMessage}
                        onAccept={() => onAcceptInvite(inviteServer.id)}
                    />
                ) : (
                    message.content?.length > 0 && (
                        <div
                            className={`mt-1 px-4 py-2.5 rounded-[16px] text-[13.5px] leading-snug ${isOwnMessage
                                ? "bg-[#fff3e6] text-[#1a1510] dark:bg-orange-500/20 dark:text-white rounded-br-[4px]"
                                : "bg-white dark:bg-zinc-700 text-[#1a1510] dark:text-white border border-[#ede9e0] dark:border-zinc-600 rounded-bl-[4px]"
                                }`}
                        >
                            <SafeMarkdown className="prose prose-sm max-w-none">
                                {message.content}
                            </SafeMarkdown>
                        </div>
                    )
                )}
                <span className="text-[11px] text-[#9a8f80] dark:text-zinc-500">{formatMessageDate(message.createdAt)}</span>
            </div>
        </div>
    );
}