import { RoomFilterBar } from "@/components/molecules/RoomFilterBar";
import { RoomsGrid } from "@/components/molecules/RoomsGrid";
import { RoomsSearchPanel } from "@/components/molecules/RoomsSearchPanel";
import type { ServerMember } from "@/types/dashboard.types";

type RoomTab = "Todas as salas" | "Minhas salas" | "Favoritas";
type SortOption = "Recentes" | "Populares" | "Alphabético";

interface RoomsTemplateProps {
    activeTab: RoomTab;
    onTabChange: (tab: string) => void;
    sort: SortOption;
    onSortChange: (value: string) => void;
    rooms: ServerMember[];
    hasNext: boolean;
    loading: boolean;
    onLoadMore: () => void;
    query: string;
    onQueryChange: (value: string) => void;
}

export function RoomsTemplate({
    activeTab,
    onTabChange,
    sort,
    onSortChange,
    rooms,
    hasNext,
    loading,
    onLoadMore,
    query,
    onQueryChange,
}: RoomsTemplateProps) {
    return (
        <div className="flex h-full min-h-0 flex-col gap-5 overflow-y-auto px-3 py-4 font-sans overscroll-contain [touch-action:pan-y] sm:gap-6 sm:px-7 sm:py-7 lg:flex-row">
            <div className="flex min-w-0 flex-1 flex-col gap-5">
                <RoomFilterBar
                    tabs={["Todas as salas", "Minhas salas", "Favoritas"]}
                    activeTab={activeTab}
                    onTabChange={onTabChange}
                    sortValue={sort}
                    sortOptions={["Recentes", "Populares", "Alphabético"]}
                    onSortChange={onSortChange}
                />
                <RoomsGrid rooms={rooms} hasNext={hasNext} loading={loading} onLoadMore={onLoadMore} />
            </div>
            <RoomsSearchPanel query={query} onQueryChange={onQueryChange} />
        </div>
    );
}