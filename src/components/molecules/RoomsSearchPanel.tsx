import { CreateRoomCard } from "@/components/organisms/CreateRoomCard";
import { SearchInput } from "@/components/atoms/SearchInput";

interface RoomsSearchPanelProps {
  query: string;
  onQueryChange: (value: string) => void;
}

export function RoomsSearchPanel({ query, onQueryChange }: RoomsSearchPanelProps) {
  return (
    <div className="flex w-full flex-shrink-0 flex-col gap-4 lg:w-[300px]">
      <SearchInput
        placeholder="Pesquisar salas..."
        value={query}
        onChange={onQueryChange}
      />
      <CreateRoomCard />
    </div>
  );
}
