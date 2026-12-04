"use client";

import { BellOff } from "lucide-react";
import { ToggleSwitch } from "@/components/atoms/ToggleSwitch";
import { useState } from "react";

interface OptionsSectionProps {
  onMuteChange?: (muted: boolean) => void;
}

export function OptionsSection({ onMuteChange }: OptionsSectionProps) {
  const [isMuted, setIsMuted] = useState(false);

  const handleMuteToggle = (checked: boolean) => {
    setIsMuted(checked);
    onMuteChange?.(checked);
  };

  return (
    <div className="px-4 py-4">
      <div className="text-[12px] font-bold uppercase tracking-[0.6px] text-[#4a4030] dark:text-white mb-3">
        Opções
      </div>
      <div className="flex items-center justify-between py-2">
        <span className="flex items-center gap-2 text-[13px] text-[#7a6f60] dark:text-zinc-400">
          <BellOff /> Silenciar notificações
        </span>
        <ToggleSwitch checked={isMuted} onChange={handleMuteToggle} />
      </div>
    </div>
  );
}
