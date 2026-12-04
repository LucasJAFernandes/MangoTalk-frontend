"use client";

import type { Contact } from "@/types/contact.types";
import { ContactHeader } from "@/components/molecules/ContactHeader";
import { OptionsSection } from "@/components/molecules/OptionsSection";

export function DetailsContact({ activeContact }: { activeContact: Contact }) {
  return (
    <div className="w-[260px] flex-shrink-0 flex flex-col gap-0 bg-white dark:bg-[#1e1e1e] border-l border-[#ede9e0] dark:border-zinc-700 overflow-y-auto">
      <ContactHeader contact={activeContact} />
      <OptionsSection />
    </div>
  );
}