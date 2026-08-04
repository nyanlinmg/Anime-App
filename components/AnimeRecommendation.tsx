import { RecommendationType } from "@/types/global";
import Link from "next/link";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

export default function AnimeRecommendation({ recommendation }: { recommendation: RecommendationType[] }) {
    if (!recommendation?.length) {
        return <p className="text-sm text-gray-500">N/A</p>;
    }

    return (
        <Carousel
            opts={{
                align: "start",
            }}
            className="w-full p-4"
        >
            <CarouselContent>
                {recommendation.map((rec) => (
                    <CarouselItem key={rec.entry.mal_id} className="pl-4 basis-auto ">
                        <Link href={`/anime/${rec.entry.mal_id}`} className="w-48 block group">
                            <div className="w-full h-60 rounded-lg overflow-hidden bg-mist-800 border border-white/10">
                                <img
                                    src={rec.entry.images.jpg.image_url}
                                    alt={rec.entry.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                />
                            </div>

                            <p className="text-[16px] text-mist-300 mt-2 line-clamp-2">{rec.entry.title}</p>
                        </Link>
                    </CarouselItem>
                ))}
            </CarouselContent>

            <CarouselPrevious className="text-black" />
            <CarouselNext className="text-black" />
        </Carousel>
    );
}