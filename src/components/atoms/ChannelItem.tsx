import { Channel } from "@/types/server.types";

interface ChannelItemProps {
  channel: Channel;
  isActive: boolean;
  onClick: () => void;
  type?: "text" | "voice";
}

export function ChannelItem({
  channel,
  isActive,
  onClick,
  type = "text",
}: ChannelItemProps) {
  if (type === "voice") {
    return (
      <button
        key={channel.id}
        onClick={onClick}
        className={`flex items-center gap-1.5 w-full px-2 py-1.5 rounded-[8px] ${
          isActive
            ? "bg-green-500/20 text-green-400"
            : "text-[#7a6f60] dark:text-zinc-400 hover:bg-[#f5f2ec] dark:hover:bg-zinc-700/40"
        }`}
      >
        <span aria-hidden="true" className="flex-shrink-0 text-[13px]">🔊</span>
        <span className="text-[12.5px] font-medium flex-1">{channel.name}</span>
        <span className="text-[11px] text-[#9a8f80] dark:text-zinc-500 font-medium">
          {String(channel.members ?? 0).padStart(2, "0")} /{" "}
          {String(channel.maxMembers ?? 10).padStart(2, "0")}
        </span>
      </button>
    );
  }

  return (
    <button
      key={channel.id}
      onClick={onClick}
      className={`flex items-center gap-1.5 w-full px-2 py-1.5 rounded-[8px] transition-all text-left ${
        isActive
          ? "bg-orange-50 dark:bg-orange-500/10 text-orange-500"
          : "text-[#7a6f60] dark:text-zinc-400 hover:bg-[#f5f2ec] dark:hover:bg-zinc-700/40 hover:text-[#1a1510] dark:hover:text-white"
      }`}
    >
      <span aria-hidden="true" className="flex-shrink-0 text-[13px]">#</span>
      <span className="text-[12.5px] font-medium flex-1">{channel.name}</span>
      {channel.unread ? (
        <span className="text-[11px] font-semibold text-orange-500">
          + {channel.unread}
        </span>
      ) : null}
    </button>
  );
}
