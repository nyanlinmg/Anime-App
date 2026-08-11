import { getCharactersDetail } from "@/services/jikan";

export default async function CharacterDetail({
    params,
} : {
    params: Promise<{id: string}>
}) {

    const {id} = await params;
    const characters = await getCharactersDetail(Number(id));
    console.log(characters);
    return (
        <div>
            <h1>{characters?.name ?? "N/A"}</h1>
        </div>
    )
}