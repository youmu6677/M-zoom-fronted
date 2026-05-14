import type { Anime, AnimeFilterParams, ApiResponse, AnimeEpisode, Category, Ranking } from '@/types'
import { mockAnimes, mockCategories, mockEpisodes, mockRankings } from './animeData'

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Mock anime API
export const animeApi = {
  // Get anime list with filters
  async getAnimeList(params: AnimeFilterParams = {}): Promise<ApiResponse<Anime[]>> {
    await delay(300)

    let result = [...mockAnimes]

    // Filter by keyword
    if (params.keyword) {
      const keyword = params.keyword.toLowerCase()
      result = result.filter(
        anime =>
          anime.title.toLowerCase().includes(keyword) ||
          anime.titleJp.includes(keyword) ||
          anime.tags.some((tag: string) => tag.includes(keyword))
      )
    }

    // Filter by tags
    if (params.tags && params.tags.length > 0) {
      result = result.filter(anime =>
        params.tags!.some((tag: string) => anime.tags.includes(tag))
      )
    }

    // Filter by categories
    if (params.categories && params.categories.length > 0) {
      result = result.filter(anime =>
        params.categories!.some((cat: string) => anime.categories.includes(cat))
      )
    }

    // Filter by status
    if (params.status) {
      result = result.filter(anime => anime.status === params.status)
    }

    // Filter by year
    if (params.year) {
      result = result.filter(anime => anime.publishYear === params.year)
    }

    // Sort
    const sortBy = params.sortBy || 'viewCount'
    const sortOrder = params.sortOrder || 'desc'
    result.sort((a, b) => {
      let aVal: number | string
      let bVal: number | string

      if (sortBy === 'updateTime') {
        aVal = new Date(a.updatedAt).getTime()
        bVal = new Date(b.updatedAt).getTime()
      } else {
        aVal = a[sortBy as keyof Anime] as number | string
        bVal = b[sortBy as keyof Anime] as number | string
      }

      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1
      }
      return aVal < bVal ? 1 : -1
    })

    // Pagination
    const page = params.page || 1
    const pageSize = params.pageSize || 12
    const total = result.length
    const totalPages = Math.ceil(total / pageSize)
    const start = (page - 1) * pageSize
    result = result.slice(start, start + pageSize)

    return {
      success: true,
      data: result,
      pagination: { page, pageSize, total, totalPages }
    }
  },

  // Get anime by ID
  async getAnimeById(id: number): Promise<ApiResponse<Anime | null>> {
    await delay(200)
    const anime = mockAnimes.find(a => a.id === id) || null
    return {
      success: !!anime,
      data: anime
    }
  },

  // Get anime episodes
  async getAnimeEpisodes(animeId: number): Promise<ApiResponse<AnimeEpisode[]>> {
    await delay(200)
    const episodes = mockEpisodes.filter(e => e.animeId === animeId)
    return {
      success: true,
      data: episodes
    }
  },

  // Get anime by IDs
  async getAnimesByIds(ids: number[]): Promise<ApiResponse<Anime[]>> {
    await delay(200)
    const animes = mockAnimes.filter(a => ids.includes(a.id))
    return {
      success: true,
      data: animes
    }
  },

  // Get related animes
  async getRelatedAnimes(animeId: number): Promise<ApiResponse<Anime[]>> {
    await delay(200)
    const anime = mockAnimes.find(a => a.id === animeId)
    if (!anime || anime.relatedAnimes.length === 0) {
      return { success: true, data: [] }
    }
    const related = mockAnimes.filter(a => anime.relatedAnimes.includes(a.id))
    return { success: true, data: related }
  },

  // Get featured animes (for homepage)
  async getFeaturedAnimes(): Promise<ApiResponse<Anime[]>> {
    await delay(300)
    const featured = mockAnimes.filter(a => a.rating >= 9.0).slice(0, 5)
    return { success: true, data: featured }
  },

  // Get latest updated animes
  async getLatestAnimes(page = 1, pageSize = 12): Promise<ApiResponse<Anime[]>> {
    await delay(300)
    const sorted = [...mockAnimes].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    const start = (page - 1) * pageSize
    return {
      success: true,
      data: sorted.slice(start, start + pageSize),
      pagination: {
        page,
        pageSize,
        total: sorted.length,
        totalPages: Math.ceil(sorted.length / pageSize)
      }
    }
  },

  // Get popular animes
  async getPopularAnimes(page = 1, pageSize = 12): Promise<ApiResponse<Anime[]>> {
    await delay(300)
    const sorted = [...mockAnimes].sort((a, b) => b.viewCount - a.viewCount)
    const start = (page - 1) * pageSize
    return {
      success: true,
      data: sorted.slice(start, start + pageSize),
      pagination: {
        page,
        pageSize,
        total: sorted.length,
        totalPages: Math.ceil(sorted.length / pageSize)
      }
    }
  },

  // Get airing (ongoing) animes
  async getAiringAnimes(): Promise<ApiResponse<Anime[]>> {
    await delay(300)
    const airing = mockAnimes.filter(a => a.status === 'airing')
    return { success: true, data: airing }
  }
}

// Mock category API
export const categoryApi = {
  async getCategories(): Promise<ApiResponse<Category[]>> {
    await delay(200)
    return { success: true, data: mockCategories }
  }
}

// Mock ranking API
export const rankingApi = {
  async getRankings(type: Ranking['type'] = 'daily'): Promise<ApiResponse<Ranking[]>> {
    await delay(250)
    const rankings = mockRankings.filter(r => r.type === type)
    return { success: true, data: rankings }
  },

  async getRankingAnimes(type: Ranking['type'] = 'daily', limit = 10): Promise<ApiResponse<Anime[]>> {
    await delay(300)
    const rankings = mockRankings.filter(r => r.type === type).slice(0, limit)
    const animes = rankings
      .sort((a, b) => a.rank - b.rank)
      .map(r => mockAnimes.find(a => a.id === r.animeId)!)
      .filter(Boolean)
    return { success: true, data: animes }
  }
}

// Export all APIs
export default {
  anime: animeApi,
  category: categoryApi,
  ranking: rankingApi
}
