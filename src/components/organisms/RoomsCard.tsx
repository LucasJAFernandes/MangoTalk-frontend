"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { ServerMember } from "@/types/dashboard.types";
import { Button } from "@/components/atoms/Button";
import { SkeletonListItem } from "@/components/molecules/SkeletonListItem";
import { RoomListItem } from "@/components/molecules/RoomListItem";

export function RoomsCard({ servers, isLoading }: { servers: ServerMember[]; isLoading?: boolean }) {
    const router = useRouter();
    const showSkeleton = isLoading || servers.length === 0;

    return (
        <div className="col-span-1 rounded-2xl p-5 border dark:bg-[#1e1e1e] dark:border-[#2a2a2a] bg-white border-gray-200">
            <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-base">As tuas salas</h2>
            </div>

            <div className="space-y-1 min-h-60 max-h-60 overflow-auto pr-1">
                {showSkeleton
                    ? Array.from({ length: 4 }).map((_, i) => <SkeletonListItem key={i} />)
                    : servers.map((room) => (
                        <RoomListItem key={room.id} room={room} onClick={() => router.push(`/dashboard/rooms/${room.id}`)} />
                    ))}
            </div>

            <Button
                variant="ghost"
                className="mt-3 w-full text-orange-500 justify-center hover:gap-2"
                rightIcon={<ArrowRight size={16} />}
                onClick={() => router.push("/dashboard/rooms/")}
            >
                Ver todas as salas
            </Button>
        </div>
    );
}