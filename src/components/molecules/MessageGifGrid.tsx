import { getSafeGifUrl } from "@/lib/gif-security";
import Image from "next/image";

export function MessageGifGrid({ gifs }: { gifs: string[] }) {
    if (!gifs?.length) return null;

    return (
        <div className="flex flex-wrap gap-1.5 mt-1.5">
            {gifs.map((url, i) => {
                const safeUrl = getSafeGifUrl(url);
                if (!safeUrl) return null;

                return (
                    <Image
                        key={`${safeUrl}-${i}`}
                        src={safeUrl}
                        alt=""
                        width={150}
                        height={150}
                        unoptimized
                        className="max-w-[150px] rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                        onClick={() => window.open(safeUrl, "_blank", "noopener,noreferrer")}
                    />
                );
            })}
        </div>
    );
}