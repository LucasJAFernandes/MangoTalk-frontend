interface ServerHeaderProps {
  serverName: string;
  serverIcon?: string;
}

import Image from "next/image";

export function ServerHeader({ serverName, serverIcon }: ServerHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#ede9e0] dark:border-zinc-700/60">
      <div className="flex items-center gap-2">
        <Image
          src={
            serverIcon ||
            `https://api.dicebear.com/9.x/shapes/svg?seed=${encodeURIComponent(
              serverName
            )}&size=80`
          }
          alt={serverName}
          width={32}
          height={32}
          unoptimized
          className="w-8 h-8 rounded-full object-cover"
        />
        <div>
          <div className="text-[13px] font-bold">{serverName}</div>
        </div>
      </div>
    </div>
  );
}
