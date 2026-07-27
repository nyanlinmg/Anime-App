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
            <div>
                <div className="relative w-full h-150 overflow-hidden">
                    <img 
                        className="w-full h-full object-cover brightness-80" 
                        src={anime?.images?.jpg?.large_image_url ?? anime?.images?.webp?.image_url} 
                        alt="" 
                    />
                    <div className="absolute inset-0 bg-linear-to-b from-transparent from-10% to-black to-80% " />
                </div>

                <div className="relative px-6 sm:px-12 -mt-80 flex flex-col lg:flex-row gap-10">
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

            <div className="mt-10 px-8 py-5 border mb-5 text-4xl font-semibold tracking-wider">
                <h1 className="ms-2">More Detail</h1>

                <div className="mt-5 font-mono grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    <div className="p-3 border border-white/20 rounded-lg w-full bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20">
                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Start Date</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.aired?.prop?.from?.day ?? "N/A"}.{ anime?.aired?.prop?.from?.month ?? "N/A"}.{anime?.aired?.prop?.from?.year ?? "N/A"}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">End Date</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.aired?.prop?.to?.day ?? "N/A"}.{ anime?.aired?.prop?.to?.month ?? "N/A"}.{anime?.aired?.prop?.to?.year ?? "N/A"}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Year</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.year}</h6>
                        </div>
                    </div>

                    <div className="p-3 border border-white/20 rounded-lg w-full bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20">
                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Source</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.source}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Duration</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.duration}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Season</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.season}</h6>
                        </div>
                    </div>

                    <div className="p-3 border border-white/20 rounded-lg w-full bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20">
                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Rating</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.rating}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Rank</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.rank}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Popularity</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.popularity}</h6>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}