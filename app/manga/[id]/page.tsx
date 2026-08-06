import { getMangaDetail } from "@/services/jikan"; // adjust path to match where jikan.ts actually lives
import { notFound } from "next/navigation";
import Image from "next/image";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function MangaDetailPage({ params }: PageProps) {
    const { id } = await params;
    const manga = await getMangaDetail(Number(id));
    
    console.log("ID:", id);
    console.log("Manga:", manga);

    if (!manga) {
        return (
            <div className="flex h-[60vh] items-center justify-center">
            <div className="text-center">
                <h1 className="text-2xl font-bold">
                Unable to load manga
                </h1>
                <p className="text-gray-500 mt-2">
                Jikan is temporarily unavailable. Please try again later.
                </p>
            </div>
            </div>
        );
    }

    const title = manga.title_english || manga.title_japanese;

    return (
        <main className="max-w-7xl mx-auto px-4 py-10">
            <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
                {/* Cover */}
                <div className="relative w-full aspect-2/3 rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md shadow-lg">
                    <Image
                        src={manga.images.jpg.large_image_url || manga.images.jpg.image_url}
                        alt={title}
                        fill
                        sizes="280px"
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Info */}
                <div className="flex flex-col gap-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                            {title}
                        </h1>
                        {manga.title_japanese && manga.title_english && (
                            <p className="text-muted-foreground mt-1">{manga.title_japanese}</p>
                        )}
                    </div>

                    {/* Stat pills */}
                    <div className="flex flex-wrap gap-2">
                        <Stat label="Score" value={manga.score} />
                        <Stat label="Rank" value={manga.rank ? `#${manga.rank}` : "N/A"} />
                        <Stat label="Popularity" value={manga.popularity ? `#${manga.popularity}` : "N/A"} />
                        <Stat label="Favorites" value={manga.favorites} />
                        <Stat label="Chapters" value={manga.chapters} />
                        <Stat label="Volumes" value={manga.volumes} />
                        <Stat label="Status" value={manga.status} />
                        <Stat label="Type" value={manga.type} />
                    </div>

                    {/* Genres / Themes */}
                    {(manga.genres?.length > 0 || manga.themes?.length > 0) && (
                        <div className="flex flex-wrap gap-2">
                            {manga.genres?.map((g) => (
                                <span
                                    key={g.mal_id}
                                    className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                                >
                                    {g.name}
                                </span>
                            ))}
                            {manga.themes?.map((t) => (
                                <span
                                    key={t.mal_id}
                                    className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground"
                                >
                                    {t.name}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Authors */}
                    {manga.authors?.length > 0 && (
                        <InfoRow label="Author(s)">
                            {manga.authors.map((a) => a.name).join(", ")}
                        </InfoRow>
                    )}

                    {/* Serialization */}
                    {manga.serializations?.length > 0 && (
                        <InfoRow label="Serialization">
                            {manga.serializations.map((s) => s.name).join(", ")}
                        </InfoRow>
                    )}

                    {/* Published */}
                    {manga.published?.prop?.from?.year && (
                        <InfoRow label="Published">
                            {manga.published.string}
                        </InfoRow>
                    )}
                </div>
            </div>

            {/* Synopsis */}
            {manga.synopsis && (
                <section className="mt-10">
                    <h2 className="text-xl font-semibold mb-3">Synopsis</h2>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {manga.synopsis}
                    </p>
                </section>
            )}

            {/* Background */}
            {manga.background && (
                <section className="mt-8">
                    <h2 className="text-xl font-semibold mb-3">Background</h2>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {manga.background}
                    </p>
                </section>
            )}
        </main>
    );
}

function Stat({ label, value }: { label: string; value?: string }) {
    if (!value || value === "null" || value === "0") return null;
    return (
        <div className="flex flex-col items-center px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md min-w-[80px]">
            <span className="text-sm font-semibold">{value}</span>
            <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</span>
        </div>
    );
}

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="text-sm">
            <span className="text-muted-foreground">{label}: </span>
            <span>{children}</span>
        </div>
    );
}