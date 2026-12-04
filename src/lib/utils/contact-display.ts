
import type { Contact } from "@/types/contact.types";

export function getContactDisplayName(contact: Contact): string {
    return contact.type === "direct" ? contact.members?.[0]?.user.name ?? contact.name : contact.name;
}

export function getContactAvatarUrl(contact: Contact): string {
    if (contact.type === "direct") {
        const user = contact.members?.[0]?.user;
        if (!user) return contact.avatar_url ?? "";
        return user.avatar_url || `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(user.name)}&size=40`;
    }
    return contact.avatar_url || `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(contact.name)}&size=40`;
}