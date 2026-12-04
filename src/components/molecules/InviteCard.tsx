import { formatMessageDate } from "@/lib/utils";
import type { ChatMessage } from "@/types/chat.types";
import Image from "next/image";

export function InviteCard({
    server,
    isOwnMessage,
    onAccept,
}: {
    server: NonNullable<ChatMessage["server"]>;
    isOwnMessage: boolean;
    onAccept: () => void;
}) {
    const disabled = server.used || isOwnMessage;

    return (
        <div
            className={`mt-1 border rounded-xl p-4 w-[320px] ${isOwnMessage ? "bg-[#fff3e6] dark:bg-orange-500/20" : "bg-white dark:bg-zinc-700"
                }`}
        >
            <div className="flex items-center gap-3">
                <Image
                    src={
                        server.server.icon_url ||
                        `https://api.dicebear.com/9.x/shapes/svg?seed=${encodeURIComponent(server.server.name)}&size=48`
                    }
                    alt="INV"
                    width={48}
                    height={48}
                    unoptimized
                    className="w-12 h-12 rounded-xl object-cover"
                />
                <div>
                    <h3 className="font-semibold">{server.server.name || "Pedido invalido"}</h3>
                    {server.expires_at && (
                        <p className="text-xs text-zinc-500">Valido ate {formatMessageDate(server.expires_at)}</p>
                    )}
                </div>
            </div>

            <button
                onClick={() => !disabled && onAccept()}
                className={`mt-3 w-full text-white rounded-lg py-2 ${isOwnMessage ? "disabled bg-zinc-500/50" : "bg-orange-500/50 hover:bg-orange-500"
                    } ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
            >
                {server.used ? "Convite usado" : "Entrar no servidor"}
            </button>
        </div>
    );
}