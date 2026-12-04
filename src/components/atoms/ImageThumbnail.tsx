import { SelectedImage } from "@/types/chat.types";
import Image from "next/image";

export function ImageThumbnail({
    image,
    selected,
    onClick,
}: {
    image: SelectedImage;
    selected: boolean;
    onClick: () => void;
}) {
    return (
        <div
            onClick={onClick}
            className={`w-16 ml-2 h-16 rounded-lg overflow-hidden border dark:border-zinc-600 ${selected ? "border-orange-900 dark:bg-orange-500" : ""
                }`}
        >
            <Image src={image.preview} alt="" width={64} height={64} unoptimized className="w-full h-full object-cover" />
        </div>
    );
}