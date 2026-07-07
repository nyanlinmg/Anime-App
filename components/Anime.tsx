import { AnimeType } from "@/types/global";
import Image from "next/image";

export default function Anime({anime} : {anime: AnimeType}) {

    return (
        <div className=" w-80 sm:w-full m-auto
        overflow-hidden cursor-pointer">
            <img className="w-full rounded-lg h-85 sm:h-75 md:h-70 aspect-3/3" src={anime?.images?.jpg?.image_url} alt="" />
            
            <div className="mt-2 px-3">
                <p className="text-lg">{anime?.title_english}</p>
                <small className="text-xs text-gray-400">{anime?.title_japanese}</small>
            </div>
        </div>
    )
}