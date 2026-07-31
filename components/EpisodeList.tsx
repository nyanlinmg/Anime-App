"use client"

import { useState, useEffect } from "react";
import { getAnimeEpisodes } from "@/services/jikan";
import { EpisodeType } from "@/types/global";
import { Badge } from "./ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const ITEMS_PER_PAGE = 4;

export default function EpisodeList({ animeId }: { animeId: number }) {
    const [page, setPage] = useState(1);
    const [episodes, setEpisodes] = useState<EpisodeType[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAnimeEpisodes(animeId, 1).then(({ data }) => {
            setEpisodes(data);
            setLoading(false);
        });
    }, [animeId]);

    if (loading) {
        return <p className="text-sm text-gray-500">Loading episodes...</p>;
    }

    if (!episodes.length) {
        return <p className="text-[18px] text-gray-500">No episodes available.</p>;
    }

    const totalPages = Math.ceil(episodes.length / ITEMS_PER_PAGE);
    const start = (page - 1) * ITEMS_PER_PAGE;
    const currentEpisodes = episodes.slice(start, start + ITEMS_PER_PAGE);

    return (
        <div>
            <div className="flex flex-col gap-3">
                {currentEpisodes.map((ep) => (
                    <div
                        key={ep.mal_id}
                        className="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/5 border border-white/10"
                    >
                        <div className="w-12 text-sm text-mist-400 shrink-0">
                            #{ep.mal_id}
                        </div>

                        <div className="flex-1">
                            <p className="text-sm font-semibold text-mist-200">
                                {ep.title || "Untitled"}
                            </p>
                            <p className="text-xs text-mist-500">
                                {ep.aired ? new Date(ep.aired).toLocaleDateString() : "N/A"}
                            </p>
                        </div>

                        <div className="flex gap-2 shrink-0">
                            {ep.filler && <Badge variant="secondary" className="bg-yellow-200 text-xs">Filler</Badge>}
                            {ep.recap && <Badge variant="secondary" className="bg-blue-200 text-xs">Recap</Badge>}
                            {ep.score != null && (
                                <span className="text-xs text-mist-400">⭐ {ep.score}</span>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {totalPages > 1 && (
                <Pagination className="mt-6">
                    <PaginationContent className="items-center gap-4">
                        <PaginationItem>
                            <PaginationPrevious
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setPage((p) => Math.max(1, p - 1));
                                }}
                            />
                        </PaginationItem>

                        <span className="text-sm text-muted-foreground">
                            Page {page} of {totalPages}
                        </span>

                        <PaginationItem>
                            <PaginationNext
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setPage((p) => Math.min(totalPages, p + 1));
                                }}
                            />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            )}
        </div>
    );
}