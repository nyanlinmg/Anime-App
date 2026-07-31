"use client"

import { useState } from "react"
import Anime from "./Anime"
import { AnimeType } from "@/types/global";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Badge } from "./ui/badge";
import Link from "next/link";

const ITEMS_PER_PAGE = 6;

export default function TopAnimeList({animeList}: {animeList: AnimeType[]}) {
    const [page, setPage] = useState(1);

    const totalPages = Math.ceil(animeList.length / ITEMS_PER_PAGE);

    const start = (page - 1) * ITEMS_PER_PAGE;
    const currentAnime = animeList.slice(start, start + ITEMS_PER_PAGE);

    return (
        <div>
            <div className="lg:hidden">
                <div className="grid grid-cols-1 cursor-pointer sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mt-5">
                    {currentAnime.map(anime => (
                        <div key={anime.mal_id} className="transition-transform duration-300 hover:scale-103 py-5 px-2">
                            <Anime anime={anime} />
                        </div>
                    ))}
                </div>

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
            </div>

            <div className="hidden lg:block">
                <div className="flex-col items-center cursor-pointer justify-center mt-5" title="go to detail page">
                    {currentAnime.map((anime, index) => (
                        <Link href={`/anime/${anime?.mal_id}`} key={anime?.mal_id}>
                            <div className="mb-4 flex gap-3 bg-mist-900 w-full justify-between items-center p-3">
                                <div className="w-20 text-lg mr-4">
                                    # {start + index + 1}
                                </div>

                                <div className="w-full flex gap-4">
                                    <div className="w-20 h-25">
                                        <img src={anime?.images?.jpg?.image_url} alt="image" className="w-full h-full" />
                                    </div>

                                    <div>
                                        <p className="text-lg font-bold mb-3">{anime?.title_english}</p>

                                        <div className="flex gap-3 flex-wrap">
                                            {anime?.genres.map(genre => (
                                                <div key={genre?.mal_id}>
                                                    <Badge variant="secondary" className="bg-emerald-200 text-xs font-bold font-mono">{genre?.name}</Badge>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className=" w-full h-20 px-5 py-3 flex justify-between items-center">
                                    <div>
                                        <p>#Score : <small>{anime?.score ?? "N/A"}</small></p>
                                        <p>#Users : <small>{anime?.favorites ?? "N/A"}</small></p>
                                    </div>

                                    <div>
                                        <p>{anime?.type === "TV" ? anime?.type + " Show" : anime?.type} {!anime?.type && "N/A"}</p>
                                        <p>{anime?.type === "TV" ? anime?.episodes + " episodes" : anime?.episodes} {!anime?.episodes && "N/A"}</p>
                                    </div>

                                    <div>
                                        <p>{anime?.season ?? " - "} {anime?.year ?? " - "}</p>
                                        <p>{anime?.airing ? anime?.status : "Finished Airing"}</p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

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
            </div>
        </div>
    )
}