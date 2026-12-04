import { Participant } from "livekit-client";
import { VideoTile } from "@/components/atoms/VideoTile";
import UserImage from "@/components/atoms/UserImage";

interface ParticipantTileProps {
  participant: Participant;
  name: string;
  identity: string;
  avatarUrl?: string | null;
  muted: boolean;
  cameraEnabled: boolean;
  badge?: string;
}

export const ParticipantTile = ({
  participant,
  name,
  identity,
  avatarUrl,
  muted,
  cameraEnabled,
  badge,
}: ParticipantTileProps) => {
  return (
    <div data-identity={identity} className="relative bg-[#f5f5f0] dark:bg-[#1c1c1c] rounded-xl flex items-center justify-center min-h-[140px] overflow-hidden">
      {cameraEnabled ? (
        <VideoTile participant={participant} />
      ) : (
        <div className="mt-0.5 w-24 h-24 relative rounded-full flex items-center justify-center flex-shrink-0 bg-green-100 text-green-600 dark:bg-zinc-800 dark:text-green-400">
          <UserImage
            className="w-2 h-2 rounded-full"
            url={
              avatarUrl ||
              `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent("Luffuspog")}&size=40`
            }
            name={name}
          />
        </div>
      )}

      <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-black/55 px-2.5 py-1 rounded-md">
        <i
          className={`ti ti-microphone${muted ? "-off" : ""} text-[13px] text-white`}
        />
        <span className="text-xs text-white font-medium">{name}</span>
        {badge && (
          <span className="text-[11px] bg-green-100 text-green-800 px-1.5 rounded-md">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
};
