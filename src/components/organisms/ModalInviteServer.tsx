"use client";
import { startTransition, useEffect, useState } from "react";
import { Button } from "@/components/atoms/Button";
import { DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../atoms/Dialog";
import { getFriendAction } from "@/app/actions/server";
import { useSocket } from "@/contexts/SocketContext";
import { SearchInviteInput } from "@/components/atoms/SearchInviteInput";
import { InviteFriendsList } from "@/components/molecules/InviteFriendsList";
import { InvitePaginationSection } from "@/components/molecules/InvitePaginationSection";

export interface user {
    id: string;
    name: string;
    avatar_url: string;
}
export interface Friend {
    friendshipId: string;
    since: string;
    user: user;
}

export function ModalAddServerFriends({
    setModal,
    open,
    serverId,
}: {
    setModal: (value: boolean) => void;
    open: boolean;
    serverId: string;
}) {
    const { socket } = useSocket();
    const [friends, setFriends] = useState<Friend[]>([]);
    const [selected, setSelected] = useState<Set<string>>(new Set());
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState<{ hasNext: boolean; totalPages: number } | null>(null);
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        if (!open) return;
        const timeout = setTimeout(async () => {
            setLoading(true);
            try {
                const res = await getFriendAction(serverId);
                if (res.success) {
                    setFriends(res.data.data);
                    setPagination(res.data.pagination);
                }
            } catch (error) {
                console.error("Erro ao carregar amigos:", error);
            } finally {
                setLoading(false);
            }
        }, 300);

        return () => clearTimeout(timeout);
    }, [page, search, open, serverId]);

    useEffect(() => {
        if (!open) {
            startTransition(() => {
                setSelected(new Set());
                setSearch("");
                setPage(1);
                setFriends([]);
            });
        }
    }, [open]);

    function toggleSelect(userId: string) {
        setSelected((prev) => {
            const next = new Set(prev);
            if (next.has(userId)) {
                next.delete(userId);
            } else {
                if (next.size >= 10) return prev;
                next.add(userId);
            }
            return next;
        });
    }

    function handleSearch(value: string) {
        setSearch(value);
        setPage(1);
        setFriends([]);
    }

    function handleSend() {
        if (!socket || selected.size === 0) return;

        setSending(true);

        socket.emit("server:invite-send", {
            serverId,
            userIds: [...selected],
        });

        socket.once("server:invite-result", (res: { success: boolean; sentTo: string[]; skipped: string[] }) => {
            setSending(false);
            if (res.success) {
                setModal(false);
            }
        });
    }

    return (
        <DialogContent className="sm:max-w-md p-0 overflow-hidden rounded-2xl border border-[#ede9e0] dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl">
            <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#ede9e0] dark:border-zinc-800">
                <DialogTitle className="text-base font-semibold text-[#1a1510] dark:text-white">
                    Convidar amigos
                </DialogTitle>
            </DialogHeader>

            <SearchInviteInput value={search} onChange={handleSearch} />

            <InviteFriendsList
                friends={friends}
                selectedIds={selected}
                loading={loading}
                onFriendToggle={toggleSelect}
            />

            {pagination && pagination.totalPages > 1 && (
                <InvitePaginationSection
                    currentPage={page}
                    totalPages={pagination.totalPages}
                    hasNext={pagination.hasNext}
                    onPreviousClick={() => { setPage((p) => Math.max(1, p - 1)); setFriends([]); }}
                    onNextClick={() => { setPage((p) => p + 1); setFriends([]); }}
                />
            )}

            <DialogFooter className="p-5">
                <Button variant="outline" onClick={() => setModal(false)}>
                    Cancelar
                </Button>
                <button
                    disabled={selected.size === 0 || loading || sending}
                    onClick={handleSend}
                    className="bg-orange-500 hover:bg-orange-600 text-white disabled:opacity-40 transition-colors px-4 py-2 rounded-lg font-semibold text-sm"
                >
                    {sending ? (
                        <span className="flex items-center gap-2">
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            A enviar...
                        </span>
                    ) : loading ? (
                        <span className="flex items-center gap-2">
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            A enviar...
                        </span>
                    ) : (
                        `Convidar`
                    )}
                </button>
            </DialogFooter>
        </DialogContent>
    );
}