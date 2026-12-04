"use client";

import { useCallback, useEffect, useState } from "react";
import { getServersAction } from "@/app/actions/server";
import { ServerMember } from "@/types/dashboard.types";
import { RoomsTemplate } from "@/components/templates/RoomsTemplate";

export type RoomType = "p2p" | "guardada";
export type Category = "Todas" | "Social" | "Tecnologia" | "Música" | "Gaming" | "Educação" | "Anime";
export type SortOption = "Recentes" | "Populares" | "Alphabético";

export default function SalasPage() {
    const [activeTab, setActiveTab] = useState<"Todas as salas" | "Minhas salas" | "Favoritas">("Todas as salas");
    const [sort, setSort] = useState<SortOption>("Recentes");
    const [rooms, setRooms] = useState<ServerMember[]>([]);
    const [page, setPage] = useState(1);
    const [hasNext, setHasNext] = useState(true);
    const [loading, setLoading] = useState(false);
    const [query, setQuery] = useState("");

    const loadData = useCallback(async (nextPage = 1, append = false, search = query) => {
        try {
            setLoading(true);
            const response = await getServersAction(nextPage, search);

            if (response.success && response.data) {
                const newRooms = response.data || [];

                setRooms((prev) => {
                    const previousRooms = Array.isArray(prev) ? prev : [];
                    const newRoomsArray = Array.isArray(newRooms) ? newRooms : [];

                    const merged = append ? [...previousRooms, ...newRoomsArray] : newRoomsArray;

                    return merged.filter(
                        (room: ServerMember, index: number, self: ServerMember[]) =>
                            index === self.findIndex((r: ServerMember) => r.id === room.id)
                    );
                });

                setHasNext(response.data.hasNext || false);
                setPage(nextPage);
            } else if (!append) {
                setRooms([]);
            }
        } catch (error) {
            console.error("Erro ao carregar:", error);
            if (!append) {
                setRooms([]);
            }
        } finally {
            setLoading(false);
        }
    }, [query]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            loadData(1, false, query);
        }, 400);
        return () => clearTimeout(timeout);
    }, [query, loadData]);

    return (
        <RoomsTemplate
            activeTab={activeTab}
            onTabChange={(value) => setActiveTab(value as typeof activeTab)}
            sort={sort}
            onSortChange={(value) => setSort(value as SortOption)}
            rooms={rooms}
            hasNext={hasNext}
            loading={loading}
            onLoadMore={() => loadData(page + 1, true)}
            query={query}
            onQueryChange={setQuery}
        />
    );
}