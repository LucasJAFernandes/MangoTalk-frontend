import SkeletonImage from "./ImageSkeleton";
export default function UserImage({ url, name, className }: { url: string | undefined, name: string | undefined, className: string }) {
    return (
        <SkeletonImage
            src={url ? url : `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(name ?? "")}`}
            fill={true}
            className={className}
            alt="Logo"
        />
    );
}