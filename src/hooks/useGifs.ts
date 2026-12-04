import { useState, useCallback } from "react";
import { SelectedGif } from "@/types/chat.types";
import { getSafeGifUrl } from "@/lib/gif-security";
import type { GiphyGif } from "@/types/giphy.types";

export const useGifs = (maxItems: number = 5) => {
    const [selectedGifs, setSelectedGifs] = useState<SelectedGif[]>([]);

    const addGif = useCallback((gif: GiphyGif) => {
        const url = getSafeGifUrl(gif.images?.fixed_height?.url || gif.images?.original?.url);
        if (url && selectedGifs.length < maxItems) {
            setSelectedGifs(prev => [...prev, { url, id: String(gif.id) }]);
            return true;
        }
        return false;
    }, [selectedGifs.length, maxItems]);

    const removeGif = useCallback((id: string) => {
        setSelectedGifs(prev => prev.filter(g => g.id !== id));
    }, []);

    const clearGifs = useCallback(() => {
        setSelectedGifs([]);
    }, []);

    return {
        selectedGifs,
        addGif,
        removeGif,
        clearGifs,
        hasGifs: selectedGifs.length > 0,
        count: selectedGifs.length,
    };
};