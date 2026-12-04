"use client";

import { ContactRow } from "@/components/organisms/ContactRow"
import { User, Users } from "lucide-react";
import { ReactNode, startTransition, useEffect, useState } from "react";
import { getConversationsAction } from "@/app/actions/conversations";
import { Dialog } from "@/components/atoms/Dialog";
import type { Contact } from "@/types/contact.types";

import { ModalFriends, user } from "@/components/organisms/ModalFriends";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";

const MessagesPage = dynamic(
    () => import("@/components/organisms/NoSelected"),
    {
        ssr: false,
        loading: () => (
            <div className="flex flex-1 items-center justify-center">
                A carregar mensagens...
            </div>
        ),
    }
);
import { ModalGroup } from "@/components/organisms/ModalGroup";
type MessageTab = "Todas" | "Diretas" | "Grupos";
export default function MensagensPage({ children }: { children: ReactNode }) {
    const router = useRouter();
    const params = useParams();
    const conversationId = params.conversationId as string;
    const [activeTab, setActiveTab] = useState<MessageTab>("Todas");
    const [Contacts, setContacts] = useState<Contact[]>([]);
    const activeContact = Contacts.find((contact) => contact.id === conversationId);
    const [modalGroup, setModalGroup] = useState<boolean>(false);
    const [modal, setModal] = useState<boolean>(false);
    const [preview, setPreview] = useState<user | null>(null);
    async function loadData() {
        try {
            const response = await getConversationsAction("");
            if (response.success && response.data) {
                startTransition(() => {
                    setContacts(response.data.conversations || []);
                });
            }
        } catch (error) {
            console.error("Erro ao carregar mensagens:", error);
        }
    }
    useEffect(() => {
        void loadData();
    }, []);


    return (
        <div className="flex h-full min-w-0 font-sans bg-[#f9f6f1] dark:bg-[#141414]">
            <div className={`${conversationId ? "hidden md:flex" : "flex"} w-full md:w-[280px] flex-shrink-0 flex-col bg-white dark:bg-[#1e1e1e] border-r border-[#ede9e0] dark:border-zinc-700`}>
                <div className="flex items-center px-4 pt-5 pb-3">
                    <h2 className="text-[17px] font-bold text-[#1a1510] dark:text-white grow">
                        Mensagens
                    </h2>
                    <div className="flex items-center justify-end">
                        <button onClick={() => setModalGroup(true)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#faf7f2] dark:hover:bg-zinc-700 text-orange-500 text-lg transition-all">
                            <Users className="w-5 h-5" />
                        </button>
                        <button onClick={() => setModal(true)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#faf7f2] dark:hover:bg-zinc-700 text-orange-500 text-lg transition-all">
                            <User className="w-5 h-5" />
                        </button>
                    </div>
                </div>
                <div className="px-4 pb-3">
                    <div className="flex gap-1 bg-[#f5f2ec] dark:bg-zinc-700/50 rounded-[12px] p-1">
                        {(["Todas", "Diretas", "Grupos"] as MessageTab[]).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 py-[6px] text-[12.5px] font-semibold rounded-[9px] transition-all ${activeTab === tab
                                    ? "bg-orange-500 text-white shadow-[0_2px_8px_rgba(249,115,22,0.25)]"
                                    : "text-[#7a6f60] dark:text-zinc-400 hover:text-[#1a1510] dark:hover:text-white"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto px-2 pb-4 scrollbar-thin">
                    {Contacts.map((contact) => (
                        <ContactRow
                            key={contact.id}
                            contact={contact}
                            isActive={conversationId == contact.id}
                            onClick={() => router.push(`/dashboard/messages/${contact.id}`)}
                        />
                    ))}

                </div>
            </div>
            <div className={`${conversationId ? "flex" : "hidden md:flex"} flex-1 flex-col min-w-0 min-h-0 h-full overflow-hidden bg-[#faf7f2] dark:bg-[#181818]`}>
                {preview || (!activeContact && !conversationId) ? <MessagesPage setpreview={setPreview} preview={preview} /> : children}
            </div>

            <Dialog open={modalGroup} onOpenChange={setModalGroup}>
                <ModalGroup setModal={setModalGroup} open={modalGroup} />
            </Dialog>
            <Dialog open={modal} onOpenChange={setModal}>
                <ModalFriends setModal={setModal} open={modal} setPreviewUser={setPreview} />
            </Dialog>
        </div>
    );
}