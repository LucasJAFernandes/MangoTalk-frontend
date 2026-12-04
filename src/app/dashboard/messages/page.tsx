"use client";
import { useChat } from "@/hooks/useChat";
import { useState } from "react";
import { MessagesPreviewTemplate } from "@/components/templates/MessagesPreviewTemplate";
import { user } from "@/components/organisms/ModalFriends";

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

    const handleSend = async () => {
        if (!messageInput.trim()) return;
        sendMessage(messageInput);
        setMessageInput("");
        stopTyping();
    };

    const handleBack = () => {
        if (preview) setpreview(null);
    };

    return (
        <MessagesPreviewTemplate
            preview={preview}
            onBack={handleBack}
            messageInput={messageInput}
            setMessageInput={setMessageInput}
            onSend={handleSend}
        />
    );
}