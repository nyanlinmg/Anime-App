import Anime from "@/components/Anime";
import HeroSection from "@/components/HeroSection";
import Manga from "@/components/Manga";
import TopAnimeList from "@/components/TopAnimeList";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import {getRandomTrendingBanner} from "@/lib/anilist"
import { getPopularNow, getTopAnime, getTopManga, getUpcoming } from "@/services/jikan";
import { AlertCircleIcon } from "lucide-react";

export default async function Home() {
  const trending = await getRandomTrendingBanner();

  const imageSrc = trending?.bannerImage ?? "/hero-anime.jpg";

  const subtitle = trending
    ? `Featuring ${trending.title} — powered by AniList`
    : "Powered by the AniList API";

  const popularAnime = await getPopularNow();
  const upcomingAnime = await getUpcoming();
  const topAnime = await getTopAnime();
  const topManga = await getTopManga();

  const uniqueTopManga = Array.from(
    new Map(topManga.map(manga => [manga.mal_id, manga])).values()
  );

  const uniquePopularAnime = Array.from(
    new Map(popularAnime.map(anime => [anime.mal_id, anime])).values()
  );

  const uniqueUpcomingAnime = Array.from(
    new Map(upcomingAnime.map(anime => [anime.mal_id, anime])).values()
  );

  const uniqueTopAnime = Array.from(
    new Map(topAnime.map(anime => [anime.mal_id, anime])).values()
  );

  return (
    <div>
      <HeroSection
        imageSrc={imageSrc}
        text="Discover every anime you've ever watched"
        subtitle={subtitle}
      />

      <div className="relative px-18 py-20">
        <div className="flex items-center justify-between">
          <h1 className="bg-linear-to-r text-2xl font-bold from-green-600 to-purple-500 font-serif bg-clip-text text-transparent mb-6">Popular This Season</h1>

          <Button size="lg" variant="default" className="px-4 text-md border border-emerald-500  cursor-pointer bg-linear-to-r from-green-600 to-purple-500 font-serif bg-clip-text hover:scale-104 text-transparent hover:border hover:border-purple-400" title="view more">
            View All
          </Button>
        </div>

        {!uniquePopularAnime.length ?
            <Alert variant="destructive" className="max-w-md mt-5 bg-red-300 border-2 border-red-500">
                <AlertCircleIcon />
                <AlertTitle className="text-lg font-bold">Data failed</AlertTitle>
                <AlertDescription className="text-lg">
                    Server error: can't fetch data
                </AlertDescription>
            </Alert> :
            <Carousel opts={{ align: "start", loop: true }}>
              <CarouselContent className="-ml-4">
                {uniquePopularAnime?.map(anime => (
                  <CarouselItem
                    key={anime?.mal_id}
                    className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                  >
                    <div className="transition-transform duration-300 hover:scale-103 relative py-5 px-2">
                      <Anime anime={anime} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="bg-gray-700" />
              <CarouselNext className="bg-gray-700" />
            </Carousel>
        }

        <div className="flex items-center justify-between mt-4">
          <h1 className="bg-linear-to-r text-2xl font-bold from-green-600 to-purple-500 font-serif bg-clip-text text-transparent mb-6">Upcoming Next Season</h1>

          <Button size="lg" variant="default" className="px-4 text-md border border-emerald-500  cursor-pointer bg-linear-to-r from-green-600 to-purple-500 font-serif bg-clip-text hover:scale-104 text-transparent hover:border hover:border-purple-400" title="view more">
            View All
          </Button>
        </div>

        {!uniqueUpcomingAnime.length ?
            <Alert variant="destructive" className="max-w-md mt-5 bg-red-300 border-2 border-red-500">
                <AlertCircleIcon />
                <AlertTitle className="text-lg font-bold">Data failed</AlertTitle>
                <AlertDescription className="text-lg">
                    Server error: can't fetch data
                </AlertDescription>
            </Alert> :
            <Carousel opts={{ align: "start", loop: true }}>
              <CarouselContent className="-ml-4">
                {uniqueUpcomingAnime?.map(anime => (
                  <CarouselItem
                    key={anime?.mal_id}
                    className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                  >
                    <div className="transition-transform duration-300 hover:scale-103 relative py-5 px-2">
                      <Anime anime={anime} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="bg-gray-700" />
              <CarouselNext className="bg-gray-700" />
            </Carousel>
        }

        <div className="mb-10">
          <div className="flex items-center justify-between mt-10">
            <h1 className="bg-linear-to-r text-2xl font-bold from-green-600 to-purple-500 font-serif bg-clip-text text-transparent mb-6">Top Anime Of All Time</h1>

            <Button size="lg" variant="default" className="px-4 text-md border border-emerald-500  cursor-pointer bg-linear-to-r from-green-600 to-purple-500 font-serif bg-clip-text hover:scale-104 text-transparent hover:border hover:border-purple-400" title="view more">
              View All
            </Button>
          </div>
          <TopAnimeList animeList={uniqueTopAnime}/>
        </div>

        <div>
          <div className="flex items-center justify-between mb-5 pt-10">
            <h1 className="bg-linear-to-r text-2xl font-bold from-green-600 to-purple-500 font-serif bg-clip-text text-transparent mb-6">Top Manga of All Time</h1>

            <Button size="lg" variant="default" className="px-4 text-md border border-emerald-500  cursor-pointer bg-linear-to-r from-green-600 to-purple-500 font-serif bg-clip-text hover:scale-104 text-transparent hover:border hover:border-purple-400" title="view more">
              View All
            </Button>
          </div>
          {!uniqueTopManga.length ?
            <Alert variant="destructive" className="max-w-md mt-5 bg-red-300 border-2 border-red-500">
                <AlertCircleIcon />
                <AlertTitle className="text-lg font-bold">Data failed</AlertTitle>
                <AlertDescription className="text-lg">
                    Server error: can't fetch data
                </AlertDescription>
            </Alert> :
            <Carousel opts={{ align: "start", loop: true }}>
              <CarouselContent className="-ml-4">
                {uniqueTopManga?.map(manga => (
                  <CarouselItem
                    key={manga?.mal_id}
                    className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                  >
                    <div className="transition-transform duration-300 hover:scale-103 relative py-5 px-2">
                      <Manga manga={manga} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="bg-gray-700" />
              <CarouselNext className="bg-gray-700" />
            </Carousel>
          }
        </div>
        
      </div>
    </div>
  );
}