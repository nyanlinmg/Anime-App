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
    title_japanese: string
}