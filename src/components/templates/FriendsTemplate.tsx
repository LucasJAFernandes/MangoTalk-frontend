import { Check, MoreHorizontal, Send, UserMinus, Users, X } from "lucide-react";
import type { Friend, FriendTab, PendingFriendRequest, SentFriendRequest } from "@/types/friends";
import Image from "next/image";

interface FriendsTemplateProps {
    sent: SentFriendRequest[];
    pending: PendingFriendRequest[];
    filteredFriends: Friend[];
    activeTab: FriendTab;
    search: string;
    openMenu: string | null;
    onTabChange: (tab: FriendTab) => void;
    onSearchChange: (value: string) => void;
    onSendRequest: () => void;
    onOpenConversation: (userId: string) => void;
    onToggleMenu: (friendshipId: string) => void;
    onBlock: (userId: string) => void;
    onRemove: (userId: string) => void;
    onCancelRequest: (friendshipId: string) => void;
    onAcceptRequest: (friendshipId: string) => void;
    onDeclineRequest: (friendshipId: string) => void;
}

const avatar = (name: string, url?: string | null) => url || `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(name)}&size=40`;

export function FriendsTemplate({
    sent, pending, filteredFriends, activeTab, search, openMenu, onTabChange, onSearchChange,
    onSendRequest, onOpenConversation, onToggleMenu, onBlock, onRemove, onCancelRequest,
    onAcceptRequest, onDeclineRequest,
}: FriendsTemplateProps) {
    return (
        <div className="flex h-full min-h-0 flex-col overflow-hidden bg-[#f9f6f1] dark:bg-[#141414] lg:flex-row">
            <div className="min-h-0 min-w-0 flex-1 overflow-y-auto p-3 overscroll-contain [touch-action:pan-y] sm:p-8">
                <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div className="flex max-w-full shrink-0 gap-1 overflow-x-auto rounded-[14px] border border-[#ede9e0] bg-white p-[5px] dark:border-zinc-700 dark:bg-[#1e1e1e]">
                        {(["Todos", "Online", "Recentes", "Bloqueados"] as FriendTab[]).map((tab) => <button key={tab} onClick={() => onTabChange(tab)} className={`rounded-[10px] px-4 py-[7px] text-[13.5px] font-semibold transition-all ${activeTab === tab ? "bg-orange-500 text-white" : "text-[#7a6f60] hover:bg-[#faf7f2] dark:text-white dark:hover:bg-[#3a3a3a]"}`}>{tab}</button>)}
                    </div>
                    <div className="relative w-full sm:w-72 sm:flex-shrink-0">
                        <input type="text" value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Adicionar amigos" className="w-full rounded-xl bg-gray-100 py-3 pl-10 pr-10 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 dark:bg-[#262626] dark:text-white dark:placeholder-gray-400" />
                        <button type="button" onClick={onSendRequest} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500"><Send className="h-4 w-4" /></button>
                    </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#ede9e0] bg-white dark:border-zinc-700/50 dark:bg-[#1e1e1e]">
                    {filteredFriends.map((friend, index) => <div key={friend.friendshipId} className={`group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-[#faf7f2] dark:hover:bg-zinc-700/20 ${index < filteredFriends.length - 1 ? "border-b border-[#ede9e0] dark:border-zinc-700/50" : ""}`}>
                        <Image src={avatar(friend.user.name, friend.user.avatar_url)} width={30} height={30} unoptimized className="rounded-full" alt={friend.user.name} />
                        <div className="min-w-0 flex-1"><div className="text-[14px] font-semibold text-[#1a1510] dark:text-white">{friend.user.name}</div></div>
                        <div className="flex items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                            <button type="button" onClick={() => onOpenConversation(friend.user.id)} className="flex h-9 w-9 items-center justify-center rounded-xl text-[#7a6f60] hover:bg-orange-50 hover:text-orange-500 dark:text-zinc-400 dark:hover:bg-orange-500/10"><Check className="h-4 w-4" /></button>
                            <button type="button" onClick={() => onToggleMenu(friend.friendshipId)} className="flex h-9 w-9 items-center justify-center rounded-xl text-[#7a6f60] hover:bg-[#f0ece4] dark:text-zinc-400 dark:hover:bg-zinc-700"><MoreHorizontal className="h-4 w-4" /></button>
                        </div>
                        {openMenu === friend.friendshipId && <div className="flex items-center gap-1"><button type="button" onClick={() => onBlock(friend.user.id)} className="flex h-9 w-9 items-center justify-center rounded-xl text-red-500" title="Bloquear"><Check className="h-4 w-4" /></button><button type="button" onClick={() => onRemove(friend.user.id)} className="flex h-9 w-9 items-center justify-center rounded-xl text-red-500" title="Remover amigo"><UserMinus className="h-4 w-4" /></button></div>}
                    </div>)}
                    {filteredFriends.length === 0 && <div className="flex flex-col items-center justify-center py-16 text-center"><Users className="mb-3 h-10 w-10 text-[#c9c0b0]" /><p className="text-[14px] font-semibold text-[#9a8f80]">Nenhum amigo encontrado</p><p className="mt-1 text-[12px] text-[#c9c0b0]">Tenta outro filtro ou adiciona novos amigos.</p></div>}
                </div>
            </div>
            <aside className="max-h-44 w-full flex-shrink-0 overflow-y-auto border-t border-[#ede9e0] bg-white dark:border-zinc-700/50 dark:bg-[#1e1e1e] sm:max-h-52 lg:max-h-none lg:w-[280px] lg:border-l lg:border-t-0">
                <RequestList title="Enviados">{sent.map((request) => <div key={request.id} className="group flex items-center gap-3"><Image src={avatar(request.receiver.name, request.receiver.avatar_url)} width={30} height={30} unoptimized className="rounded-full" alt={request.receiver.name} /><span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-[#1a1510] dark:text-white">{request.receiver.name}</span><button type="button" onClick={() => onCancelRequest(request.id)} className="flex h-7 w-7 items-center justify-center rounded-lg text-orange-500"><Check className="h-4 w-4" /></button></div>)}</RequestList>
                <RequestList title="Recebidos">{pending.map((request) => <div key={request.friendshipId} className="group flex items-center gap-3"><Image src={avatar(request.sender.name, request.sender.avatar_url)} width={30} height={30} unoptimized className="rounded-full" alt={request.sender.name} /><span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-[#1a1510] dark:text-white">{request.sender.name}</span><div className="flex gap-1"><button type="button" onClick={() => onAcceptRequest(request.friendshipId)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500 text-white"><Check className="h-3.5 w-3.5" /></button><button type="button" onClick={() => onDeclineRequest(request.friendshipId)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f0ede8] text-[#9a8f80]"><X className="h-3.5 w-3.5" /></button></div></div>)}</RequestList>
            </aside>
        </div>
    );
}

function RequestList({ title, children }: { title: string; children: React.ReactNode }) {
    return <section className="p-3 sm:p-5"><h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#6b5e4f] dark:text-zinc-400 sm:mb-4">{title}</h3><div className="flex flex-col gap-3 sm:gap-4">{children}</div></section>;
}