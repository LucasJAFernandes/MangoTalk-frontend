"use client";

import { Check, LogOut, UserMinus, UserPlus } from "lucide-react";
import type { Contact } from "@/types/contact.types";
import { FavoriteStar } from "@/components/atoms/FavoriteStar";
import Image from "next/image";

interface ContactActionButton {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

interface ContactHeaderProps {
  contact: Contact;
  onToggleFavorite?: () => void;
}

export function ContactHeader({
  contact,
  onToggleFavorite,
}: ContactHeaderProps) {
  const getActionButtons = (): ContactActionButton[] => {
    const baseActions: ContactActionButton[] = [];

    if (contact.type === "group") {
      baseActions.push(
        { icon: <UserPlus />, label: "Add User" },
        { icon: <UserPlus />, label: "Remove User" },
        { icon: <LogOut />, label: "Sair" }
      );
    }

    if (contact.type === "direct") {
      baseActions.push(
        { icon: <UserMinus />, label: "Remover" },
        { icon: <Check />, label: "Bloquear" }
      );
    }

    return baseActions;
  };

  const actionButtons = getActionButtons();

  return (
    <div className="flex flex-col items-center gap-2 px-5 pt-6 pb-5 border-b border-[#ede9e0] dark:border-zinc-700">
      <FavoriteStar onToggle={onToggleFavorite} />

      <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl text-white font-bold shadow-lg overflow-hidden">
        <Image
          src={
            contact.avatar_url ||
            `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(
              contact.name
            )}`
          }
          alt={contact.name}
          width={64}
          height={64}
          unoptimized
          className="w-full h-full object-cover"
        />
      </div>

      <div className="text-center">
        <div className="text-[15px] font-bold text-[#1a1510] dark:text-white flex items-center gap-1 justify-center">
          {contact.name}
        </div>
      </div>

      <div className="flex items-center gap-3 mt-1">
        {actionButtons.map((action) => (
          <div key={action.label} className="flex flex-col items-center gap-1">
            <button
              onClick={action.onClick}
              className="w-10 h-10 flex items-center justify-center rounded-[12px] bg-[#faf7f2] dark:bg-zinc-700/50 hover:bg-[#fff3e6] dark:hover:bg-zinc-600 text-[#4a4030] dark:text-white transition-all text-base"
            >
              {action.icon}
            </button>
            <span className="text-[10px] text-[#9a8f80] dark:text-zinc-500">
              {action.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
