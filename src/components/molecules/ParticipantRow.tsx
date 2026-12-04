import UserImage from "@/components/atoms/UserImage";
import { Mic, Check } from "lucide-react";

interface ParticipantRowProps {
  name: string;
  identity: string;
  avatarUrl?: string | null;
  muted: boolean;
}

export const ParticipantRow = ({
  name,
  identity,
  avatarUrl,
  muted,
}: ParticipantRowProps) => {
  return (
    <div data-identity={identity} className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5">
      <div className="mt-0.5 w-6 h-6 relative rounded-full flex items-center justify-center flex-shrink-0 bg-green-100 text-green-600 dark:bg-zinc-800 dark:text-green-400">
        <UserImage
          className="w-2 h-2 rounded-full"
          url={
            avatarUrl ||
            `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(name)}&size=40`
          }
          name={name}
        />
      </div>
      <span className="text-[13px] flex-1 truncate">{name}</span>
      {muted ? (
        <Check className="w-4 text-[#9a8f80] dark:text-zinc-500" />
      ) : (
        <Mic className="w-4 text-green-600 dark:text-green-400" />
      )}
    </div>
  );
};
