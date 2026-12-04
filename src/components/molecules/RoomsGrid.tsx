import { RoomCard } from "@/components/organisms/RoomCard";
import { ServerMember } from "@/types/dashboard.types";
import { LoadMoreButton } from "@/components/atoms/LoadMoreButton";

interface RoomsGridProps {
  rooms: ServerMember[];
  hasNext: boolean;
  loading: boolean;
  onLoadMore: () => void;
}

export function RoomsGrid({ rooms, hasNext, loading, onLoadMore }: RoomsGridProps) {
  return (
    <>
      <div className="grid min-w-0 grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-3 sm:grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
        {rooms.map((room, index) => (
          <RoomCard key={room.id} room={room} index={index} />
        ))}
      </div>

      {hasNext && <LoadMoreButton loading={loading} onClick={onLoadMore} />}
    </>
  );
}
