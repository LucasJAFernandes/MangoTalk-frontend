import { Grid } from "@giphy/react-components";
import type { GifsResult } from "@giphy/js-fetch-api";
import type { GiphyGif } from "@/types/giphy.types";

interface GifGridProps {
    width?: number;
    columns?: number;
    gutter?: number;
    fetchGifs: (offset: number) => Promise<GifsResult>;
    onGifClick: (gif: GiphyGif) => void;
}
export const GifGrid = ({ width = 350, columns = 2, gutter = 2, fetchGifs, onGifClick }: GifGridProps) => {
    return (
        <div className="h-[400px] overflow-y-auto">
            <Grid
                width={width}
                columns={columns}
                gutter={gutter}
                fetchGifs={fetchGifs}
                onGifClick={(gif, e) => {
                    e.preventDefault();
                    onGifClick(gif);
                }}
            />
        </div>
    );
};