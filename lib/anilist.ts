
const QUERY = `
  query {
    Page(perPage: 15) {
      media(sort: TRENDING_DESC, type: ANIME) {
        title {
          romaji
          english
        }
        bannerImage
      }
    }
  }
`;

export interface TrendingAnime {
  title: string;
  bannerImage: string;
}

export async function getRandomTrendingBanner(): Promise<TrendingAnime | null> {
  try {
    const res = await fetch("https://graphql.anilist.co", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: QUERY }),
      next: { revalidate: 3600 }, // cache for 1 hour
    });

    if (!res.ok) {
      return null;
    }

    const json = await res.json();
    const animeList = json.data.Page.media;

    // pick a random anime from the list
    const randomIndex = Math.floor(Math.random() * animeList.length);
    const anime = animeList[randomIndex];

    return {
      title: anime.title.english || anime.title.romaji,
      bannerImage: anime.bannerImage,
    };
  } catch {
    return null; // network error, AniList down, etc.
  }
}