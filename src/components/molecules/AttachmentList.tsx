import { AttachmentPreview } from "@/components/atoms/AttachmentPreview";

interface AttachmentListProps {
    images: Array<{ id: string; preview: string }>;
    gifs: Array<{ id: string; url: string }>;
    onRemoveImage: (id: string) => void;
    onRemoveGif: (id: string) => void;
}

export const AttachmentList = ({
    images,
    gifs,
    onRemoveImage,
    onRemoveGif
}: AttachmentListProps) => {
    if (images.length === 0 && gifs.length === 0) return null;

    return (
        <div className="flex items-center gap-2 px-5 pt-3 flex-wrap">
            {images.map((img) => (
                <AttachmentPreview
                    key={img.id}
                    src={img.preview}
                    onRemove={() => onRemoveImage(img.id)}
                    type="image"
                />
            ))}
            {gifs.map((gif) => (
                <AttachmentPreview
                    key={gif.id}
                    src={gif.url}
                    onRemove={() => onRemoveGif(gif.id)}
                    type="gif"
                />
            ))}
        </div>
    );
};