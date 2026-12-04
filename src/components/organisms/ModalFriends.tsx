"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/atoms/Button";
import { DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../atoms/Dialog";
import { getFriendsAction } from "@/app/actions/user";
import { getConversationValidationAction } from "@/app/actions/conversations";
import { useRouter } from "next/navigation";
import { SearchFriendInput } from "@/components/atoms/SearchFriendInput";
import { FriendsList } from "@/components/molecules/FriendsList";
import { PaginationControls } from "@/components/atoms/PaginationControls";
import { FriendUser } from "@/types/friends";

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

export function ModalFriends({ setPreviewUser, setModal, open }: { setPreviewUser: (user: FriendUser | null) => void; setModal: (value: boolean) => void; open: boolean }) {
    const router = useRouter();
    const [friends, setFriends] = useState<Friend[]>([]);
    const [selected, setSelected] = useState<Friend | null>(null);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState<{ hasNext: boolean; totalPages: number } | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!open || friends.length !== 0) return;
        const timeout = setTimeout(async () => {
            setLoading(true);
            try {
                const res = await getFriendsAction(page, search);
                if (res.success) {
                    setFriends(
                        res.data.data.map((friend) => ({
                            ...friend,
                            user: {
                                ...friend.user,
                                avatar_url: friend.user.avatar_url ?? "",
                            },
                        })),
                    );
                    setPagination(res.data.pagination);
                }
            } catch (error) {
                console.error("Erro ao carregar amigos:", error);
            } finally {
                setLoading(false);
            }
        }, 300);

        return () => clearTimeout(timeout);
    }, [page, search, open, friends.length]);

    function handleSearch(value: string) {
        setSearch(value);
        setPage(1);
    }

    async function validateSelect(friend: Friend) {
        try {
            const res = await getConversationValidationAction(friend.user.id);
            if (res.success) {
                if (res.data.conversationId) {
                    router.push(`/dashboard/messages/${res.data.conversationId}`);
                } else {
                    setPreviewUser(friend.user);
                }
            }
        } catch (error) {
            console.error("Erro ao carregar amigos:", error);
        }
    }

    return (
        <DialogContent className="sm:max-w-md p-0 overflow-hidden rounded-2xl border border-[#ede9e0] dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl">
            <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#ede9e0] dark:border-zinc-800">
                <div className="flex items-center gap-2">
                    <DialogTitle className="text-base font-semibold text-[#1a1510] dark:text-white">
                        Amigos
                    </DialogTitle>
                </div>
            </DialogHeader>

            <SearchFriendInput value={search} onChange={handleSearch} />

            <FriendsList
                friends={friends}
                selectedFriendId={selected?.friendshipId || null}
                loading={loading}
                searchQuery={search}
                onSelectFriend={setSelected}
            />

            {pagination && pagination.totalPages > 1 && (
                <div className="px-6 pb-4">
                    <PaginationControls
                        currentPage={page}
                        totalPages={pagination.totalPages}
                        hasNext={pagination.hasNext}
                        onPreviousClick={() => setPage((p) => Math.max(1, p - 1))}
                        onNextClick={() => setPage((p) => p + 1)}
                    />
                </div>
            )}

            <DialogFooter className="p-5">
                <Button variant="outline" onClick={() => setModal(false)}>
                    Cancelar
                </Button>
                <Button
                    disabled={!selected}
                    onClick={() => {
                        if (selected) {
                            setModal(false);
                            validateSelect(selected);
                        }
                    }}
                    className="bg-orange-500 hover:bg-orange-600 text-white disabled:opacity-40"
                >
                    Iniciar conversa
                </Button>
            </DialogFooter>
        </DialogContent>
    );
}