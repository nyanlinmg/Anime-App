import { number } from "framer-motion"

export type AnimeType = {
    mal_id: string,
    url: string,
    images: {
        jpg: {
            image_url: string,
            large_image_url: string
        },
        webp: {
            image_url: string
        }
    },
    trailer: {
        youtube_id: string,
        url: string,
        embed_url: string
    },
    title_english: string,
    title_japanese: string,
    type: string,
    episodes: string,
    status: string,
    airing: string,
    source: string,
    background: string,
    theme: {
        openings: string[],
        endings: string[]
    },
    demographics: OtherJikanType[],
    themes: OtherJikanType[],
    aired: {
        from: string,
        to: string,
        prop: {
            from : {
                day: number,
                month: number,
                year : number
            },
            to: {
                day: number,
                month: number,
                year: number
            },
            string: string
        }
    },
    duration: string,
    rtelations: relationType[],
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
    genres: OtherJikanType[],
    relations: relationType[],
    characters: CharacterType[],
    staff: StaffType[]
}

export type RecommendationType = {
    entry: {
        mal_id: number,
        url: string,
        images: {
            jpg: {
                image_url: string
            }
        },
        title: string
    },
    url: string,
    votes: number
}

export type relationType = {
    "relation" : string,
    "entry" : OtherJikanType[]
}

export type OtherJikanType = {
    mal_id: number,
    type: string,
    name: string,
    url: string
}

export type StaffType = {
    person : {
        mal_id: number,
        url: string,
        images : {
            jpg : {
                image_url : string
            }
        },
        name: string
    },
    positions: string[]
}

export type CharacterFullType = {
    mal_id : number,
    url: string,
    images : {
        jpg: {
            image_url: string,
            small_image_url: string
        }
    },
    name: string,
    name_kanji: string,
    nicknames: string[],
    favorites: number,
    about: string,
    anime: AnimeTypeForChar[],
    manga: MangaTypeForChar[],
    voices: VoiceActorType[]
}

export type MangaTypeForChar = {
    role: string,
    manga: {
        mal_id: number,
        url: string,
        images: {
            jgp: {
                image_url: string,
                small_image_url: string,
                large_image_url: string
            }
        },
        title: string
    }
}

export type AnimeTypeForChar = {
    role: string,
    anime: {
        mal_id: number,
        url: string,
        images: {
            jgp: {
                image_url: string,
                small_image_url: string,
                large_image_url: string
            }
        },
        title: string
    }
}

export type CharacterType = {
    character : {
        mal_id: number,
        url: string,
        images: {
            jpg: {
                image_url: string,
                small_image_url: string
            }
        }
        name: string,
    }
    role: string,
    voice_actors: VoiceActorType[]
}

export type VoiceActorType = {
    person : {
        mal_id: number,
        url: string,
        images: {
            jpg: {
                image_url: string
            }
        },
        name: string
    },
    language: string
}

export type EpisodeType = {
    mal_id: number,
    url: string,
    title: string,
    title_japanese: string,
    title_romanji: string,
    aired: string | null,
    score: number | null,
    filler: boolean,
    recap: boolean,
    forum_url: string

}

export type MangaType = {
    mal_id : string,
    url: string,
    images : {
        jpg : {
            image_url : string,
            large_image_url : string
        },
        webp : {
            image_url : string
        }
    },
    published: {
        from: string,
        to: string,
        prop: {
            from : {
                day: number,
                month: number,
                year : number
            },
            to: {
                day: number,
                month: number,
                year: number
            },
        }
        string: string
    },
    approved : boolean,
    title_english : string,
    title_japanese : string,
    type: string,
    chapters : string,
    volumes : string,
    status: string,
    publishing: boolean,
    score: string,
    rank: string,
    popularity: string,
    favorites : string,
    synopsis : string,
    background : string,
    authors : OtherJikanType[],
    genres : OtherJikanType[],
    themes: OtherJikanType[],
    relations: relationType[],
    serializations: OtherJikanType[]
}

export type UserType = {
    id: number,
    name: string,
    username: string,
    email: string,
    password: string,
    image?: string
}