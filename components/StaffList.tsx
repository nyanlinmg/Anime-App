"use client"

import { useState } from "react";
import { CharacterType, StaffType } from "@/types/global";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const ITEMS_PER_PAGE = 4;

export default function StaffList({ staff }: { staff : StaffType[] }) {
    const [page, setPage] = useState(1);

    if (!staff.length) {
        return <p className="text-[18px] text-gray-500">Staff are not available.</p>;
    }

    const totalPages = Math.ceil(staff.length / ITEMS_PER_PAGE);
    const start = (page - 1) * ITEMS_PER_PAGE;
    const currentStaff = staff.slice(start, start + ITEMS_PER_PAGE);

    return (
        <div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
                {currentStaff?.map((staff, id) => {

                    return (
                        <div
                            className="sm:flex items-center border-2 border-mist-700 justify-between bg-mist-900"
                            key={id}
                        >
                            <div className=" w-full flex gap-4">
                                <div className="w-50 h-30 md:h-50">
                                    {
                                        staff?.person?.images?.jpg ? (
                                            <img
                                                className="w-full h-full object-cover"
                                                src={staff.person?.images?.jpg?.image_url}
                                                alt={staff.person?.name}
                                            />
                                        ) : (
                                            <img
                                                className="w-full h-full object-cover"
                                                src="/no_profile.svg"
                                                alt="character not found"
                                            />
                                        )
                                    }
                                </div>
                                <div className="w-full mt-2">
                                    <p className="font-semibold">{staff.person?.name ?? "N/A"}</p>
                                    <p className="text-md text-mist-500">{staff.positions ?? "N/A"}</p>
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