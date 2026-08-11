import { AnimeType, CharacterFullType, CharacterType, EpisodeType, MangaType, RecommendationType, relationType, StaffType } from "@/types/global";
import next from "next";

const BASE_URL = "https://api.jikan.moe/v4";

interface JikanResponse {
    data: AnimeType[]
}

interface EpisodesResponse {
    data: EpisodeType[],
    pagination: {
        last_visible_page: number,
        has_next_page: boolean
    }
}

export async function getAnimeRecommendations(id: number) : Promise<RecommendationType[]> {
   try {

        const res = await fetch(`${BASE_URL}/anime/${id}/recommendations`, {
            next: {revalidate: 3600}
        });

        if(!res.ok) {
            return [];
        }

        const {data} = await res.json();

        return data;

    } catch {
        return [];
    } 
}

export async function getAnimeRelation(id: number) : Promise<relationType[]> {
    try {

        const res = await fetch(`${BASE_URL}/anime/${id}/relations`, {
            next: {revalidate: 3600}
        });

        if(!res.ok) {
            return [];
        }

        const {data} = await res.json();

        return data;

    } catch {
        return [];
    }
}

export async function getAnimeStaff(id: number) : Promise<StaffType[]> {
    try {

        const res = await fetch(`${BASE_URL}/anime/${id}/staff`, {
            next: {revalidate: 3600}
        });

        if(!res.ok) {
            return [];
        }

        const {data} = await res.json();

        return data;

    } catch {
        return [];
    }
}

export async function getAnimeCharacters(id: number) : Promise<CharacterType[]> {
    try {

        const res = await fetch(`${BASE_URL}/anime/${id}/characters`, {
            next: {revalidate: 3600}
        });

        if(!res.ok) {
            return [];
        }

        const {data} = await res.json();

        return data;

    }catch {
        return [];
    }
}

export async function getAnimeEpisodes(id: number, page = 1) : Promise<EpisodesResponse> {
    try {
        const res = await fetch(`${BASE_URL}/anime/${id}/episodes?page=${page}`, {
            next: {revalidate: 3600}
        });

        if(!res.ok) {
            return { data: [], pagination: { last_visible_page: 1, has_next_page: false}}
        }

        const json = await res.json();

        return {
            data: json.data ?? [],
            pagination: json.pagination ?? { last_visible_page: 1, has_next_page: false}
        }

    } catch {
        return {data: [], pagination: { last_visible_page: 1, has_next_page: false}}
    }
}

export async function getAnimeDetail(id: number) : Promise<AnimeType | null> {
    try {
        const res = await fetch(`${BASE_URL}/anime/${id}/full`, {
            method: 'GET',
            next: {revalidate: 3600}
        });

        if(!res.ok) {
            return null;
        }

        const {data} = await res.json();

        return data;
    } catch {
        return null;
    }
}

export async function getTopManga() : Promise<MangaType[]> {
    try{
        const res = await fetch(`${BASE_URL}/top/manga`, {
            next: {revalidate: 3600}
        });

        if(!res.ok) {
            return [];
        }

        const {data} = await res.json();

        return data;
    }catch {
        return [];
    }
}

export async function getTopAnime() : Promise<AnimeType[]> {
    try{
        const res = await fetch(`${BASE_URL}/top/anime`, {
            next: {revalidate: 3600}
        });

        if(!res.ok) {
            return [];
        }

        const {data} : JikanResponse = await res.json();

        return data;
    }catch{
        return [];
    }
}

export async function getUpcoming() : Promise<AnimeType[]> {
    try{
        const res = await fetch(`${BASE_URL}/seasons/upcoming`, {
            next: {revalidate: 3600}
        });

        if(!res.ok) {
            return [];
        }

        const {data} : JikanResponse = await res.json();

        return data;

    }catch{
        return [];
    }
}

export async function getPopularNow() : Promise<AnimeType[]> {
    try{
        const res = await fetch(`${BASE_URL}/seasons/now`, {
            next: {revalidate: 3600}
        });

        if(!res.ok){
            return [];
        }

        const {data} : JikanResponse = await res.json();

        return data;

    }catch{
        return [];
    }
}

// manga

export async function getMangaDetail(id: number): Promise<MangaType | null> {
    try {
        const res = await fetch(`${BASE_URL}/manga/${id}`, {
            method: 'GET',
            next: { revalidate: 3600 }
        });

        if (!res.ok) {
            return null;
        }

        const { data } = await res.json();
        return data;
    } catch (err) {
        return null;
    }
}

// character

export async function getCharactersDetail(id: number) : Promise<CharacterFullType | null> {
    try {
        const res = await fetch(`${BASE_URL}/characters/${id}`, {
            next: {revalidate: 3600}
        });

        if (!res.ok) {
            return null;
        }

        const { data } = await res.json();
        return data;
    }catch (err) {
        return null;
    }
}