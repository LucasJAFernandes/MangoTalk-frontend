"use client";

import { useRouter } from "next/navigation";
import { ActionRow } from "../molecules/ActionRow";
import Image from "next/image";

export function CreateRoomCard() {
    const router = useRouter();

    return (
        <div className="bg-gradient-to-br from-orange-500 via-orange-400 to-orange-300 rounded-[20px] p-[22px] flex flex-col gap-3 shadow-[0_8px_32px_rgba(249,115,22,0.19)]">
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-[17px] font-extrabold text-white m-0 mb-[3px]">Criar nova sala</h2>
                </div>
                <div className="flex bg-white/20 rounded-full p-1 dark:bg-black/20 items-center gap-2">
                    <Image src="/logo_notext.png" alt="MangoTalk Logo" width={32} height={32} className="h-8 w-8" />
                </div>
            </div>
            <ActionRow
                title="Cria um server privado e seguro"
                subtitle="Conversa com amigos, familiares ou colegas de trabalho."
                onClick={() => router.push("/dashboard/rooms/create")}
            />
        </div>
    );
}