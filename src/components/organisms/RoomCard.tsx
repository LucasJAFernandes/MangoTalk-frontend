"use client";

import { ServerMember } from "@/types/dashboard.types";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { RoomIcon } from "@/components/atoms/RoomIcon";
import { RoomContent } from "@/components/molecules/RoomContent";

export function RoomCard({ room, index }: { room: ServerMember; index: number }) {
    const [hovered, setHovered] = useState(false);
    const router = useRouter();

    return (
        <div
            className="flex items-center gap-4 px-5 py-4 bg-white dark:bg-zinc-900 border border-[#f0ede6] dark:border-[#3f3a35] rounded-2xl border-[1.5px] transition-all duration-[220ms] cursor-pointer animate-slideUp"
            style={{
                animationDelay: `${index * 60}ms`,
                transform: hovered ? "translateY(-2px)" : "translateY(0)",
            }}
            onClick={() => router.push(`/dashboard/rooms/${room.id}`)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <RoomIcon name={room.name} iconUrl={room.icon_url ?? undefined} />
            <RoomContent name={room.name} description={room.description ?? ""} />
        </div>
    );
}