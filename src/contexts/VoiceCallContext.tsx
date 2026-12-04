"use client";
import { createContext, useContext, ReactNode } from "react";
import { useVoiceRoom } from "@/hooks/useVoiceRoom";
import { useSocket } from "@/contexts/SocketContext";

const VoiceCallContext = createContext<ReturnType<typeof useVoiceRoom> | null>(null);

export function VoiceCallProvider({ children }: { children: ReactNode }) {
    const { socket } = useSocket();
    const voice = useVoiceRoom(socket);

    return (
        <VoiceCallContext.Provider value={voice}>
            {children}
        </VoiceCallContext.Provider>
    );
}

export function useVoiceCall() {
    const ctx = useContext(VoiceCallContext);
    if (!ctx) throw new Error("useVoiceCall must be used within VoiceCallProvider");
    return ctx;
}