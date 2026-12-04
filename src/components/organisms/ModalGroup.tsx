"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/atoms/Button";
import {
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../atoms/Dialog";
import { getFriendsAction } from "@/app/actions/user";
import { postCreateGroupAction } from "@/app/actions/conversations";
import { useRouter } from "next/navigation";
import { GroupImageSection } from "@/components/molecules/GroupImageSection";
import { GroupFriendsSelection } from "@/components/molecules/GroupFriendsSelection";

export interface User {
    id: string;
    name: string;
    avatar_url: string;
}

export interface Friend {
    friendshipId: string;
    since: string;
    user: User;
}

interface SelectedImage {
    file: File;
    preview: string;
}

export function ModalGroup({ setModal, open, }: { setModal: (value: boolean) => void; open: boolean; }) {
    const router = useRouter();
    const [friends, setFriends] = useState<Friend[]>([]);
    const [selectedFriends, setSelectedFriends] = useState<Friend[]>([]);
    const [namegroup, setNameGroup] = useState("");
    const [search, setSearch] = useState("");
    const [selectedImg, setSelectedImg] = useState<SelectedImage | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        return () => {
            if (selectedImg?.preview) URL.revokeObjectURL(selectedImg.preview);
        };
    }, [selectedImg]);

    useEffect(() => {
        if (!open) return;
        const timeout = setTimeout(async () => {
            setLoading(true);
            try {
                const res = await getFriendsAction(1, search);
                if (res.success) {
                    setFriends(
                        res.data.data.map((friend) => ({
                            ...friend,
                            user: {
                                ...friend.user,
                                avatar_url: friend.user.avatar_url ?? "",
                            },
                        }))
                    );
                }
            } catch (error) {
                console.error("Erro ao carregar amigos:", error);
            } finally {
                setLoading(false);
            }
        }, 300);

        return () => clearTimeout(timeout);
    }, [search, open]);

    function toggleFriend(friend: Friend) {
        setSelectedFriends((prev) =>
            prev.find((f) => f.friendshipId === friend.friendshipId)
                ? prev.filter((f) => f.friendshipId !== friend.friendshipId)
                : [...prev, friend]
        );
    }

    function handleImageChange(file: File) {
        if (selectedImg?.preview) URL.revokeObjectURL(selectedImg.preview);
        setSelectedImg({ file, preview: URL.createObjectURL(file) });
    }

    function handleRemoveImage() {
        if (selectedImg?.preview) URL.revokeObjectURL(selectedImg.preview);
        setSelectedImg(null);
    }

    async function handleSubmit() {
        if (!namegroup.trim() || selectedFriends.length < 1) return;
        setLoading(true);
        try {
            const res = await postCreateGroupAction(namegroup, selectedFriends.map((f) => f.user.id), selectedImg?.file);
            if (res.success) {
                router.push(`/dashboard/messages/${res.data.conversationId}`);
            }
            setModal(false);
            resetForm();
        } finally {
            setLoading(false);
        }
    }

    function resetForm() {
        setNameGroup("");
        setSearch("");
        setSelectedFriends([]);
        handleRemoveImage();
    }

    const canSubmit = namegroup.trim().length > 0 && selectedFriends.length >= 1;

    return (
        <DialogContent className="sm:max-w-md p-0 overflow-hidden rounded-2xl border border-[#ede9e0] dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl">
            <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#ede9e0] dark:border-zinc-800">
                <DialogTitle className="text-base font-semibold text-[#1a1510] dark:text-white">
                    Criar grupo
                </DialogTitle>
            </DialogHeader>

            <div className="px-6 py-4 space-y-5 max-h-[70vh] overflow-y-auto">
                <GroupImageSection
                    selectedImage={selectedImg}
                    groupName={namegroup}
                    onImageChange={handleImageChange}
                    onImageRemove={handleRemoveImage}
                    onGroupNameChange={setNameGroup}
                />

                <GroupFriendsSelection
                    friends={friends}
                    selectedFriends={selectedFriends}
                    searchQuery={search}
                    loading={loading}
                    onSearchChange={setSearch}
                    onFriendToggle={toggleFriend}
                />
            </div>

            <DialogFooter className="px-6 py-4 border-t border-[#ede9e0] dark:border-zinc-800 flex gap-2">
                <Button
                    variant="outline"
                    onClick={() => { setModal(false); resetForm(); }}
                    className="flex-1 border-[#ede9e0] dark:border-zinc-700 text-[#6b6257] dark:text-zinc-400 hover:bg-[#f5f2ec] dark:hover:bg-zinc-800"
                >
                    Cancelar
                </Button>
                <Button
                    disabled={!canSubmit || loading}
                    onClick={handleSubmit}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white disabled:opacity-40 transition-colors"
                >
                    {loading ? "A criar…" : `Criar grupo${selectedFriends.length > 0 ? ` (${selectedFriends.length})` : ""}`}
                </Button>
            </DialogFooter>
        </DialogContent>
    );
}