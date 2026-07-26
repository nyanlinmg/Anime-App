import { getAnimeDetail } from "@/services/jikan"
import { notFound } from "next/navigation";

export default async function AnimeDetail({
    params,
} : {
    params: Promise<{id: string}>
}) {
    const { id } = await params;
    const anime = await getAnimeDetail(Number(id));

    if(!anime) {
        return (
            <div>
                <h1>Anime not found</h1>
                <p>We couldn't find the anime you are looking for</p>
            </div>
        )
    }
    
    return (
        <div>
            <div className="relative w-full h-150 overflow-hidden">
                <img 
                    className="w-full h-full object-cover brightness-80" 
                    src={anime?.images?.jpg?.large_image_url ?? anime?.images?.webp?.image_url} 
                    alt="" 
                />
                <div className="absolute inset-0 bg-linear-to-b from-transparent from-10% to-black to-80% " />
            </div>

            <div className="relative px-6 sm:px-12 -mt-80 flex flex-col sm:flex-row gap-10">
                <img 
                    className="w-40 sm:w-56 object-cover rounded-lg shadow-xl shrink-0" 
                    src={anime?.images?.jpg?.image_url} 
                    alt={anime?.title_english} 
                />

                <div className="flex flex-col justify-center pb-2">
                    <h1 className="text-2xl sm:text-3xl mb-2 font-bold text-white">
                        {anime?.title_english}
                    </h1>

                    <p className="text-sm text-taupe-400">{anime?.title_japanese}</p>

                    <div className="flex flex-wrap gap-3 text-sm text-gray-400 mt-2">
                        <span>⭐ {anime?.score ?? "N/A"}</span>
                        <span>{anime?.type}</span>
                        <span>{anime?.episodes ?? "?"} eps</span>
                        <span className="capitalize">{anime?.status}</span>
                    </div>

                    <p className="text-gray-300 text-sm mt-4 max-w-2xl">
                        {anime?.synopsis ?? "No synopsis available."}
                    </p>
                </div>
            </div>

        </div>
    )
}