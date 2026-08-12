import {
  AnimeType,
  CharacterFullType,
  CharacterType,
  EpisodeType,
  MangaType,
  RecommendationType,
  relationType,
  StaffType,
} from "@/types/global";

const BASE_URL = "https://api.jikan.moe/v4";

interface JikanResponse<T> {
  data: T;
}

interface EpisodesResponse {
  data: EpisodeType[];
  pagination: {
    last_visible_page: number;
    has_next_page: boolean;
  };
}

/**
 * Helper to handle fetch retries for Jikan.
 * Handles 504 timeouts and 429 rate limits gracefully.
 * Uses console.warn instead of console.error to avoid triggering Next.js dev overlays.
 */
async function jikanFetch<T>(
  endpoint: string,
  retries = 3,
  delay = 1500
): Promise<T | null> {
  const url = `${BASE_URL}${endpoint}`;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        next: { revalidate: 6000 },
      });

      if (res.ok) {
        const json = await res.json();
        return json;
      }

      // Retry on rate-limits (429) or server gateway timeouts (502, 503, 504)
      if ([429, 502, 503, 504].includes(res.status) && attempt < retries) {
        console.warn(
          `Jikan API ${res.status} on ${endpoint}. Retrying (${attempt}/${retries})...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay * attempt));
        continue;
      }

      console.warn(`Jikan fetch failed [${res.status}]: ${endpoint}`);
      return null;
    } catch (err) {
      if (attempt === retries) {
        console.warn(`Jikan network error on ${endpoint}:`, err);
        return null;
      }
      await new Promise((resolve) => setTimeout(resolve, delay * attempt));
    }
  }

  return null;
}

/* ================= ANIME ================= */

export async function getAnimeRecommendations(
  id: number
): Promise<RecommendationType[]> {
  const res = await jikanFetch<JikanResponse<RecommendationType[]>>(
    `/anime/${id}/recommendations`
  );
  return res?.data ?? [];
}

export async function getAnimeRelation(id: number): Promise<relationType[]> {
  const res = await jikanFetch<JikanResponse<relationType[]>>(
    `/anime/${id}/relations`
  );
  return res?.data ?? [];
}

export async function getAnimeStaff(id: number): Promise<StaffType[]> {
  const res = await jikanFetch<JikanResponse<StaffType[]>>(`/anime/${id}/staff`);
  return res?.data ?? [];
}

export async function getAnimeCharacters(id: number): Promise<CharacterType[]> {
  const res = await jikanFetch<JikanResponse<CharacterType[]>>(
    `/anime/${id}/characters`
  );
  return res?.data ?? [];
}

export async function getAnimeEpisodes(
  id: number,
  page = 1
): Promise<EpisodesResponse> {
  const json = await jikanFetch<EpisodesResponse>(
    `/anime/${id}/episodes?page=${page}`
  );
  return {
    data: json?.data ?? [],
    pagination: json?.pagination ?? {
      last_visible_page: 1,
      has_next_page: false,
    },
  };
}

export async function getAnimeDetail(id: number): Promise<AnimeType | null> {
  const res = await jikanFetch<JikanResponse<AnimeType>>(`/anime/${id}/full`);
  return res?.data ?? null;
}

export async function getTopAnime(): Promise<AnimeType[]> {
  const res = await jikanFetch<JikanResponse<AnimeType[]>>("/top/anime");
  return res?.data ?? [];
}

export async function getUpcoming(): Promise<AnimeType[]> {
  const res = await jikanFetch<JikanResponse<AnimeType[]>>("/seasons/upcoming");
  return res?.data ?? [];
}

export async function getPopularNow(): Promise<AnimeType[]> {
  const res = await jikanFetch<JikanResponse<AnimeType[]>>("/seasons/now");
  return res?.data ?? [];
}

/* ================= MANGA ================= */

export async function getTopManga(): Promise<MangaType[]> {
  const res = await jikanFetch<JikanResponse<MangaType[]>>("/top/manga");
  return res?.data ?? [];
}

export async function getMangaDetail(id: number): Promise<MangaType | null> {
  const res = await jikanFetch<JikanResponse<MangaType>>(`/manga/${id}`);
  return res?.data ?? null;
}

/* ================= CHARACTERS ================= */

// In services/jikan.ts
export async function getCharactersDetail(
  id: number
): Promise<CharacterFullType | null> {
  // Pass higher retries (4) and a longer delay (2500ms) specifically for character fetches
  let res = await jikanFetch<JikanResponse<CharacterFullType>>(
    `/characters/${id}/full`,
    4,
    2500
  );

  if (!res) {
    res = await jikanFetch<JikanResponse<CharacterFullType>>(
      `/characters/${id}`,
      4,
      2500
    );
  }

  return res?.data ?? null;
}