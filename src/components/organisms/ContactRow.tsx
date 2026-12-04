import UserImage from "../atoms/UserImage";
import { getContactDisplayName, getContactAvatarUrl } from "@/lib/utils/contact-display";
import type { Contact } from "@/types/contact.types";

export function ContactRow({
    contact,
    isActive,
    onClick,
}: {
    contact: Contact;
    isActive: boolean;
    onClick: () => void;
}) {
    const displayName = getContactDisplayName(contact);
    const avatarUrl = getContactAvatarUrl(contact);

    return (
        <button
            onClick={onClick}
            className={`w-full mt-2 flex items-center gap-3 px-3 py-[10px] rounded-[12px] transition-all text-left ${isActive ? "bg-[#fff3e6] dark:bg-zinc-700" : "hover:bg-[#faf7f2] dark:hover:bg-zinc-700/50"
                }`}
        >

            <div className="relative w-7 h-7 rounded-full overflow-hidden bg-zinc-400 flex items-center justify-center">
                <UserImage url={avatarUrl} name={displayName} className={""} />
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-[#1a1510] dark:text-white truncate flex items-center gap-1">
                        {displayName}
                    </span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                    {contact.last_message_id && (
                        <span className="text-[12.5px] text-[#7a6f60] dark:text-zinc-400 truncate">{contact.last_message_id?.content}</span>
                    )}
                </div>
            </div>
        </button>
    );
}