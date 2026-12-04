"use client";

import { InputBox } from "@/components/organisms/InputBox";
import { ChatHeader } from "@/components/molecules/ChatHeader";
import { EmptyMessageState } from "@/components/molecules/EmptyMessageState";
import { useChat } from "@/hooks/useChat";
import { useState } from "react";
import { user } from "./ModalFriends";

export default function MessagesPage({
  preview,
  setpreview,
}: {
  preview: user | null;
  setpreview: (user: user | null) => void;
}) {
  const [messageInput, setMessageInput] = useState("");
  const {
    sendMessage,
    stopTyping,
  } = useChat({ receiverId: preview?.id || "" });

  const handleSendMessage = async () => {
    if (!messageInput.trim()) return;
    sendMessage(messageInput);
    setMessageInput("");
    stopTyping();
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#faf7f2] h-full overflow-y-auto dark:bg-[#181818]">
      {preview ? (
        <>
          <ChatHeader
            userName={preview.name}
            onBackClick={() => setpreview(null)}
            isOnline={false}
          />
          <EmptyMessageState
            userName={preview.name}
            avatarUrl={preview?.avatar_url ?? undefined}
          />
          <InputBox
            onSend={handleSendMessage}
            messageInput={messageInput}
            setMessageInput={setMessageInput}
          />
        </>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-[#faf7f2] dark:bg-[#181818]">
          <p className="text-[#7a6f60] dark:text-zinc-400">
            Selecione uma conversa para começar
          </p>
        </div>
      )}
    </div>
  );
}