import { AnimeType } from "@/types/global";

const BASE_URL = "https://api.jikan.moe/v4";

interface JikanResponse {
    data: AnimeType[]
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