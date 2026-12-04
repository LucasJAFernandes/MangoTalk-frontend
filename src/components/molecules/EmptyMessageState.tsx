import Image from "next/image";

interface EmptyMessageStateProps {
  userName: string;
  avatarUrl?: string;
}

export function EmptyMessageState({ userName, avatarUrl }: EmptyMessageStateProps) {
  const defaultAvatar = `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(
    userName || ""
  )}`;

  return (
    <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-2">
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold overflow-hidden">
          <Image
            src={avatarUrl || defaultAvatar}
            alt={userName}
            width={80}
            height={80}
            unoptimized
            className="w-full h-full object-cover"
          />
        </div>
        <div className="text-center">
          <h3 className="text-xl font-bold text-[#1a1510] dark:text-white mb-2">
            {userName}
          </h3>
          <p className="text-[#7a6f60] dark:text-zinc-400">
            Vocês ainda não conversam por aqui
          </p>
        </div>
      </div>
    </div>
  );
}
