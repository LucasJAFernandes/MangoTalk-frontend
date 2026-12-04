"use client";

import { MoreHorizontal, Phone, Search, Video } from "lucide-react";

interface ChatHeaderProps {
  userName: string;
  onBackClick: () => void;
  isOnline?: boolean;
}

export function ChatHeader({ userName, onBackClick, isOnline }: ChatHeaderProps) {
  const headerActions = [
    { icon: <Search />, label: "Pesquisar" },
    { icon: <Phone />, label: "Chamada" },
    { icon: <Video />, label: "Vídeo" },
    { icon: <MoreHorizontal />, label: "Mais" },
  ];

  return (
    <div className="flex items-center justify-between px-5 py-3.5 bg-white dark:bg-[#1e1e1e] border-b border-[#ede9e0] dark:border-zinc-700">
      <div className="flex items-center gap-3">
        <button
          onClick={onBackClick}
          className="text-[#7a6f60] dark:text-zinc-400 hover:text-[#1a1510] dark:hover:text-white mr-1 text-lg transition-colors"
        >
          ‹
        </button>
        <div className="flex items-center gap-2">
          <div className="text-[14px] font-bold text-[#1a1510] dark:text-white">{userName}</div>
          {isOnline !== undefined && (
            <span
              aria-label={isOnline ? "Online" : "Offline"}
              className={`h-2 w-2 rounded-full ${isOnline ? "bg-green-500" : "bg-zinc-400"}`}
            />
          )}
        </div>
      </div>
      <div className="flex items-center gap-1">
        {headerActions.map((btn) => (
          <button
            key={btn.label}
            title={btn.label}
            className="w-9 h-9 flex items-center justify-center rounded-[10px] text-[#7a6f60] dark:text-zinc-400 hover:bg-[#faf7f2] dark:hover:bg-zinc-700 hover:text-[#1a1510] dark:hover:text-white transition-all text-base"
          >
            {btn.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
