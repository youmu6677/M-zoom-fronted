// Anime type definitions

export interface Anime {
  id: number
  title: string
  titleJp: string
  cover: string
  banner?: string
  description: string
  tags: string[]
  rating: number
  viewCount: number
  publishYear: number
  status: 'airing' | 'finished' | 'upcoming'
  episodes: number
  duration: number // minutes per episode
  studios: string[]
  directors: string[]
  categories: string[]
  characters: Character[]
  relatedAnimes: number[] // IDs
  comments: Comment[]
  createdAt: string
  updatedAt: string
}

export interface Character {
  id: number
  name: string
  nameJp: string
  avatar: string
  role: 'main' | 'supporting' | 'minor'
  voiceActors: VoiceActor[]
}

export interface VoiceActor {
  id: number
  name: string
  language: string
  avatar: string
}

export interface Comment {
  id: number
  userId: number
  userName: string
  userAvatar: string
  content: string
  rating: number
  likes: number
  createdAt: string
  replies?: Comment[]
}

export interface AnimeEpisode {
  id: number
  animeId: number
  episodeNumber: number
  title: string
  cover: string
  duration: number
  views: number
  releaseDate: string
}

export interface Category {
  id: number
  name: string
  nameEn: string
  icon: string
  count: number
}

export interface Ranking {
  id: number
  animeId: number
  rank: number
  type: 'daily' | 'weekly' | 'monthly' | 'all'
  period: string
}

// API Request/Response types
export interface PageParams {
  page?: number
  pageSize?: number
}

export interface AnimeFilterParams extends PageParams {
  keyword?: string
  tags?: string[]
  categories?: string[]
  status?: Anime['status']
  year?: number
  sortBy?: 'rating' | 'viewCount' | 'updateTime' | 'publishYear'
  sortOrder?: 'asc' | 'desc'
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  pagination?: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}
