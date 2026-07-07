export type AnimeType = {
    mal_id: string,
    url: string,
    images: {
        jpg: {
            image_url: string
        },
        webp: {
            image_url: string
        }
    },
    trailer: {
        youtube_id: string,
        url: string
    },
    title_english: string,
    title_japanese: string,
    type: string,
    episodes: string,
    status: string,
    airing: string,
    aired: {
        from: string,
        to: string,
    },
    duration: string,
    members: string,
    favorites: string,
    rating: string,
    score: string,
    rank: string,
    popularity: string,
    synopsis: string,
    season: string,
    year: string,
    producers: OtherJikanType[],
    studios: OtherJikanType[],
    genres: OtherJikanType[]
}

export type OtherJikanType = {
    mal_id: string,
    type: string,
    name: string,
    url: string
}