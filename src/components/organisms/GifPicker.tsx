"use client";
import { useState, useCallback } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { SearchInput } from "@/components/atoms/SearchInput";
import { GifGrid } from "@/components/atoms/GifGrid";
import { getGifs } from "@/app/actions/gifs";
import type { GiphyGif } from "@/types/giphy.types";

interface GifPickerProps {
    onSelect: (gif: GiphyGif) => void;
    initialQuery?: string;
    width?: number;
    columns?: number;
}

export const GifPicker = ({
    onSelect,
    initialQuery = "reação",
    width = 350,
    columns = 2
}: GifPickerProps) => {
    const [search, setSearch] = useState(initialQuery);
    const debouncedSearch = useDebounce(search, 500);


    const fetchGifs = useCallback(
        async (offset: number) => {
            return getGifs(debouncedSearch, offset, 20);
        },
        [debouncedSearch]
    );

    return (
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden">
            <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Pesquisar GIF..."
            />

            <GifGrid
                key={debouncedSearch}
                width={width}
                columns={columns}
                fetchGifs={fetchGifs}
                onGifClick={onSelect}
            />
        </div>
    );
};

export default GifPicker;