import { AnimeType, MangaType } from "@/types/global";
import next from "next";

const BASE_URL = "https://api.jikan.moe/v4";

interface JikanResponse {
    data: AnimeType[]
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