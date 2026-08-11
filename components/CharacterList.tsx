"use client"

import { useState } from "react";
import { CharacterType } from "@/types/global";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import Link, { useLinkStatus } from "next/link";

const ITEMS_PER_PAGE = 4;

export default function CharacterList({ character }: { character: CharacterType[] }) {
    const [page, setPage] = useState(1);

    const limitedCharacters = character.slice(0, 50);

    function LinkLoadingOverlay() {
        const {pending} = useLinkStatus();

        if(!pending) return null;

        return (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-lg z-10">
                <span className="text-white text-sm">Loading...</span>
            </div>
        )
    }

    if (!character.length) {
        return <p className="text-[18px] text-gray-500">Characters are not available.</p>;
    }

    const totalPages = Math.ceil(limitedCharacters.length / ITEMS_PER_PAGE);
    const start = (page - 1) * ITEMS_PER_PAGE;
    const currentCharacter = limitedCharacters.slice(start, start + ITEMS_PER_PAGE);

    return (
        <div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
                {currentCharacter?.map((entry) => {
                    const japaneseVA = entry.voice_actors?.find(
                        (va) => va.language === "Japanese"
                    );

                    return (
                        <div
                            className="sm:flex items-center border-2 border-mist-700 justify-between bg-mist-900"
                            key={entry.character.mal_id}
                        >
                            <div className=" w-full flex gap-3 mb-2 sm:mb-0">
                                <div className="w-full h-50">
                                    <Link title="click to see more details" href={`/character/${entry.character?.mal_id}`}>
                                        {
                                            entry?.character?.images?.jpg?.image_url ? (
                                                <img
                                                    className="w-full h-full object-cover"
                                                    src={entry.character?.images?.jpg?.image_url}
                                                    alt={entry.character?.name}
                                                />
                                            ) : (
                                                <img
                                                    className="w-full h-full object-cover"
                                                    src="/no_profile.svg"
                                                    alt="character not found"
                                                />
                                            )
                                        }

                                        <LinkLoadingOverlay />
                                    </Link>
                                </div>
                                <div className="w-full mt-2">
                                    <p className="font-semibold">{entry.character?.name ?? "N/A"}</p>
                                    <p className="text-md text-mist-500">{entry.role ?? "N/A"}</p>
                                </div>
                            </div>

                            <div className=" w-full flex gap-3 text-end">
                                <div className="w-full mt-2">
                                    <p className="font-semibold">
                                        {japaneseVA?.person?.name ?? "N/A"}
                                    </p>
                                    <p className="text-md text-mist-500">Japanese VA</p>
                                </div>
                                <div className="w-full h-50">
                                    {japaneseVA?.person?.images?.jpg?.image_url ? (
                                        <img
                                            className="w-full h-full object-cover"
                                            src={japaneseVA.person.images.jpg.image_url}
                                            alt={japaneseVA.person?.name}
                                        />
                                    ) : (
                                        <img
                                            className="w-full h-full object-cover"
                                            src="/no_profile.svg"
                                            alt="VA is not found"
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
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