"use client";

import { Button } from "@/components/ui/button";
import { Heart as HeartIcon } from "lucide-react";
import { useApp } from "@/provider/AppProvider";

export default function WatchlistActions() {
    const { auth } = useApp();

    if (!auth) return null;

    return (
        <div className="flex gap-5 items-center mt-4">
            <Button className="tracking-wider bg-blue-500 hover:bg-blue-300 hover:text-black cursor-pointer">
                Add to watchlist
            </Button>
            <Button variant="destructive" className="cursor-pointer">
                <HeartIcon />
            </Button>
        </div>
    );
}