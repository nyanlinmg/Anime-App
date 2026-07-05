import Anime from "@/components/Anime";
import HeroSection from "@/components/HeroSection";
import {getRandomTrendingBanner} from "@/lib/anilist"
import { getPopularNow } from "@/services/jikan";

export default async function Home() {
  const trending = await getRandomTrendingBanner();

  // Falls back to a local image in /public if AniList has no
  // banner available or the request fails.
  const imageSrc = trending?.bannerImage ?? "/hero-anime.jpg";

  const subtitle = trending
    ? `Featuring ${trending.title} — powered by AniList`
    : "Powered by the AniList API";

  const popularAnime = await getPopularNow();

  const uniqueAnime = Array.from(
    new Map(popularAnime.map(anime => [anime.mal_id, anime])).values()
  );

  return (
    <div>
      <HeroSection
        imageSrc={imageSrc}
        text="Discover every anime you've ever watched"
        subtitle={subtitle}
      />

      <div className="grid grid-cols-1 py-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 text-center mt-3 gap-4 px-5">
        {uniqueAnime?.map(anime => (
            <Anime key={anime?.mal_id} anime={anime} />
        ))}
      </div>
      
    </div>
  );
}