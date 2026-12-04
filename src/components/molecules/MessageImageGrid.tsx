import Image from "next/image";

export function MessageImageGrid({ images }: { images: string[] }) {
    if (!images?.length) return null;

    return (
        <div className="flex flex-wrap gap-1.5 mt-1.5">
            {images.map((url, i) => (
                <Image
                    key={i}
                    src={url}
                    alt=""
                    width={150}
                    height={200}
                    unoptimized
                    className="max-w-[150px] max-h-[200px] rounded-lg object-cover cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
                />
            ))}
        </div>
    );
}