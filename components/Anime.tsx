"use client"

import { AnimeType } from "@/types/global";
import Image from "next/image";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import Link, { useLinkStatus } from "next/link";

function LinkLoadingOverlay() {
    const { pending } = useLinkStatus();

    if (!pending) return null;

    return (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-lg z-10">
            <span className="text-white text-sm">Loading...</span>
        </div>
    );
}

export default function Anime({anime} : {anime: AnimeType}) {
    const isSmallScreen = useMediaQuery("(max-width: 640px)");

    return (
        <HoverCard openDelay={150} closeDelay={150}>
            <HoverCardTrigger asChild>
                <Link href={`/anime/${anime?.mal_id}`}>
                    <div className=" w-80 sm:w-full m-auto overflow-hidden cursor-pointer">
                        <img className="w-full rounded-lg h-85 sm:h-75 md:h-70 aspect-3/3" src={anime?.images?.jpg?.image_url} alt={anime?.title_english} />
                        
                        <div className="mt-2 px-3">
                            <p className="text-lg">{anime?.title_english}</p>
                            <small className="text-xs text-gray-400">{anime?.title_japanese}</small>
                        </div>

                        <LinkLoadingOverlay />
                    </div>
                </Link>
            </HoverCardTrigger>

            <HoverCardContent
                side={isSmallScreen ? "bottom" : "right"}
                align={isSmallScreen ? "center" : "start"}
                sideOffset={12}
                className="w-80 bg-mist-900 border border-gray-600 text-white"
            >
                <div className="flex flex-col gap-2">
                    <h4 className="text-sm font-bold font-serif">
                        {anime?.title_english}
                    </h4>

                    <p className="text-xs text-mist-500 line-clamp-4">
                        {anime?.synopsis ?? "No synopsis available."}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-mist-400 mt-1">
                        <span>⭐ {anime?.score ?? "N/A"}</span>
                        <span>{anime?.type}</span>
                        <span>{anime?.episodes ?? "?"} eps</span>
                        <span className="capitalize">{anime?.status}</span>
                    </div>

                    {anime?.genres?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                            {anime.genres.slice(0, 3).map((genre) => (
                                <span
                                    key={genre.mal_id}
                                    className="text-[10px] px-2 py-0.5 rounded-full bg-mist-800 border border-gray-600 text-mist-400"
                                >
                                    {genre.name}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </HoverCardContent>
        </HoverCard>
    )
}