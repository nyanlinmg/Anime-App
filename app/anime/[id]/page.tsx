import { Button } from "@/components/ui/button";
import { getAnimeCharacters, getAnimeDetail, getAnimeRecommendations, getAnimeRelation, getAnimeStaff } from "@/services/jikan"
import { notFound } from "next/navigation";

import { Heart as HeartIcon, Video } from "lucide-react";
import { useApp } from "@/provider/AppProvider";
import WatchlistActions from "@/components/WatchListActions";
import EpisodeList from "@/components/EpisodeList";
import CharacterList from "@/components/CharacterList";
import StaffList from "@/components/StaffList";
import AnimeRelation from "@/components/AnimeRelation";
import AnimeRecommendation from "@/components/AnimeRecommendation";

export default async function AnimeDetail({
    params,
} : {
    params: Promise<{id: string}>
}) {
    const { id } = await params;
    const anime = await getAnimeDetail(Number(id));
    const character = await getAnimeCharacters(Number(id));
    const staff = await getAnimeStaff(Number(id));
    const relation = await getAnimeRelation(Number(id));
    const recommendation = await getAnimeRecommendations(Number(id));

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

                        <WatchlistActions />
                    </div>
                </div>
            </div>

            <div className="mt-10 px-8 py-5 mb-5 text-4xl font-semibold tracking-wider">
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
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.year ?? "N/A"}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Producers</h6>
                            <h6 className="text-sm font-semibold flex flex-wrap gap-2 mt-3 text-mist-300">
                                {anime?.producers?.map((producer) => (
                                    <span
                                        key={producer.mal_id}
                                        className="text-[12px] px-3 py-1 rounded-full bg-mist-800 border border-gray-600 text-mist-400"
                                    >
                                        {producer.name}
                                    </span>
                                ))}

                                {!anime?.producers?.length && "N/A"}
                            </h6>
                        </div>
                    </div>

                    <div className="p-3 border border-white/20 rounded-lg w-full bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20">
                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Source</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.source ?? "N/A"}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Duration</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.duration ?? "N/A"}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Season</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.season ?? "N/A"}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Genres</h6>
                            <h6 className="text-sm font-semibold flex flex-wrap gap-2 mt-3 text-mist-300">
                                {anime?.genres?.map((genre) => (
                                    <span
                                        key={genre.mal_id}
                                        className="text-[12px] px-3 py-1 rounded-full bg-mist-800 border border-gray-600 text-mist-400"
                                    >
                                        {genre.name}
                                    </span>
                                ))}

                                {!anime?.genres?.length && "N/A"}
                            </h6>
                        </div>

                    </div>

                    <div className="p-3 border border-white/20 rounded-lg w-full bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20">
                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Rating</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.rating ?? "N/A"}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Rank</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.rank ?? "N/A"}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Popularity</h6>
                            <h6 className="text-sm font-semibold text-mist-300">{anime?.popularity ?? "N/A"}</h6>
                        </div>

                        <div className="p-2">
                            <h6 className="text-[16px] font-semibold text-mist-400 mb-1">Studios</h6>
                            <h6 className="text-sm font-semibold flex flex-wrap gap-2 mt-3 text-mist-300">
                                {anime?.studios?.map((studio) => (
                                    <span
                                        key={studio.mal_id}
                                        className="text-[12px] px-3 py-1 rounded-full bg-mist-800 border border-gray-600 text-mist-400"
                                    >
                                        {studio.name}
                                    </span>
                                ))}

                                {!anime?.studios?.length && "N/A"}
                            </h6>
                        </div>
                    </div>
                </div>
            </div>

            <div className=" px-8 py-3 text-4xl tracking-widest mx-5 mb-5 border-t-gray-600 rounded-lg">
                <h1 className="flex items-center gap-5 mb-3">Trailer <Video size="40"/> </h1>

                <div className="flex flex-col xl:flex-row gap-6">
                    {anime?.trailer?.embed_url ? (
                        <div className="lg:w-180 lg:h-100 md:h-100 h-80 border shrink-0">
                            <iframe src={anime?.trailer?.embed_url} className="w-full h-full" title="trailer" allowFullScreen />
                        </div>
                    ): (
                        <p className="text-[18px] text-gray-400">Trailer is not available</p>
                    )}

                    <div className="flex-1 font-mono normal-case tracking-normal">
                        <h6 className="text-[16px] font-semibold text-mist-400 mb-2">Opening</h6>
                        {anime?.theme?.openings?.map((op, i) => (
                            <p key={i} className="text-sm text-mist-300 mb-3">{op}</p>
                        ))}

                        {!anime?.theme?.openings?.length && <p className="text-sm text-gray-500">N/A</p>}

                        <h6 className="text-[16px] font-semibold text-mist-400 mb-2 mt-4">Ending</h6>
                        {anime?.theme?.endings?.map((ed, i) => (
                            <p key={i} className="text-sm text-mist-300 mb-3">{ed}</p>
                        ))}

                        {!anime?.theme?.endings?.length && <p className="text-sm text-gray-500">N/A</p>}

                        <h6 className="text-[16px] font-semibold text-mist-400 mb-2 mt-4">Themes</h6>
                        <div className="flex gap-2">
                            {anime?.themes?.map((theme) => (
                                <span
                                    key={theme.mal_id}
                                    className="text-[12px] px-3 py-1 rounded-full bg-mist-800 border border-gray-600 text-mist-400"
                                >
                                    {theme.name}
                                </span>
                            ))}

                            {!anime?.themes?.length && <p className="text-sm text-gray-500">N/A</p>}
                        </div>

                        <h6 className="text-[16px] font-semibold text-mist-400 mb-2 mt-4">Themes</h6>
                        <div className="flex gap-2">
                            {anime?.demographics?.map((demo) => (
                                <span
                                    key={demo.mal_id}
                                    className="text-[12px] px-3 py-1 rounded-full bg-mist-800 border border-gray-600 text-mist-400"
                                >
                                    {demo.name}
                                </span>
                            ))}

                            {!anime?.demographics?.length && <p className="text-sm text-gray-500">N/A</p>}
                        </div>

                    </div>
                </div>
            </div>

            <div className="px-8 py-3 mx-5 mb-10">
                <h1 className="text-4xl tracking-widest mb-5">Episodes</h1>
                <EpisodeList animeId={Number(id)} />
            </div>

            <div className="px-8 py-3 mx-5 mb-10">
                <h1 className="text-4xl tracking-widest mb-5">Characters</h1>
                <CharacterList character={character} />
            </div>

            <div className="px-8 py-3 mx-5 mb-10">
                <h1 className="text-4xl tracking-widest mb-5">Staff</h1>
                <StaffList staff={staff} />
            </div>

            <div className="px-8 py-3 mx-5 mb-10">
                <h1 className="text-4xl tracking-widest mb-5">Relations</h1>
                <AnimeRelation relation={anime?.relations ?? []} />
            </div>

            <div className="px-8 py-3 mx-5 mb-10">
                <h1 className="text-4xl tracking-widest mb-5">Recommendations</h1>
                <AnimeRecommendation recommendation={recommendation} />
            </div>
        </div>
    )
}