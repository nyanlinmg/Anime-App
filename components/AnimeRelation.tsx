import { relationType } from "@/types/global";
import { getAnimeDetail } from "@/services/jikan";
import Link from "next/link";

export default function AnimeRelation({ relation }: { relation: relationType[] }) {
    const filtered = relation?.filter(
        (rel) => rel.relation === "Sequel" || rel.relation === "Prequel"
    );

    if (!filtered?.length) {
        return <p className="text-sm text-gray-500">N/A</p>;
    }

    return (
        <div className="flex flex-col gap-6">
            {filtered.map((rel, i) => (
                <div key={i}>
                    <h6 className="text-[18px] font-semibold text-mist-400 mb-3">{rel.relation}</h6>

                    <div className="flex flex-wrap gap-4">
                        {rel.entry.map((entry) => (
                            <RelatedCard key={entry.mal_id} entry={entry} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

async function RelatedCard({ entry }: { entry: relationType["entry"][number] }) {
    const isAnime = entry.type === "anime";
    const anime = isAnime ? await getAnimeDetail(entry?.mal_id) : null;

    const poster = anime?.images?.jpg?.image_url;
    const title = anime?.title_english ?? entry.name;

    return (
        <Link
            href={`/anime/${entry?.mal_id}`}
            className="w-50 border border-mist-500 rounded-lg p-2 shrink-0 group"
        >
            <div className="w-full h-48 rounded-lg overflow-hidden bg-mist-800 border border-white/10">
                {poster ? (
                    <img
                        src={poster}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                ) : (
                    <div className="w-full relative h-full">
                        <img
                            src="/not_found.jpg"
                            alt={title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />

                        <p className="absolute inset-0 z-10 flex items-center justify-center text-2xl font-bold text-white">
                            404
                        </p>
                    </div>
                )}
            </div>

            <p className="text-[18px] text-mist-300 mt-2">{title}</p>
            <p className="text-[16px] text-mist-300 mt-2">({entry?.type})</p>
        </Link>
    );
}