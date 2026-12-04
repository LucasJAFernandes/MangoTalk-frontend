import { Skeleton } from "@/components/atoms/Skeleton";

export function SkeletonListItem() {
    return (
        <div className="w-full flex items-center gap-3 p-2.5 rounded-xl">
            <Skeleton className="w-10 h-10 rounded-xl" />
            <div className="flex-1 min-w-0 space-y-2">
                <Skeleton className="h-3.5 w-2/3" />
                <Skeleton className="h-3 w-1/3" />
            </div>
        </div>
    );
}