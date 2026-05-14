import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Anime, AnimeFilterParams } from '@/types'
import { animeApi } from '@/api'

export const useAnimeStore = defineStore('anime', () => {
  // State
  const animes = ref<Anime[]>([])
  const currentAnime = ref<Anime | null>(null)
  const featuredAnimes = ref<Anime[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const pagination = ref({
    page: 1,
    pageSize: 12,
    total: 0,
    totalPages: 0
  })

  // Getters
  const hasMore = computed(() => pagination.value.page < pagination.value.totalPages)

  // Actions
  async function fetchAnimes(params: AnimeFilterParams = {}) {
    loading.value = true
    error.value = null
    try {
      const response = await animeApi.getAnimeList(params)
      if (response.success) {
        animes.value = response.data
        if (response.pagination) {
          pagination.value = response.pagination
        }
      } else {
        error.value = response.message || 'Failed to fetch animes'
      }
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function fetchAnimeById(id: number) {
    loading.value = true
    error.value = null
    try {
      const response = await animeApi.getAnimeById(id)
      if (response.success && response.data) {
        currentAnime.value = response.data
      } else {
        error.value = 'Anime not found'
      }
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function fetchFeaturedAnimes() {
    loading.value = true
    error.value = null
    try {
      const response = await animeApi.getFeaturedAnimes()
      if (response.success) {
        featuredAnimes.value = response.data
      }
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function loadMore(params: AnimeFilterParams = {}) {
    if (!hasMore.value) return

    const nextPage = pagination.value.page + 1
    loading.value = true
    try {
      const response = await animeApi.getAnimeList({ ...params, page: nextPage })
      if (response.success) {
        animes.value = [...animes.value, ...response.data]
        if (response.pagination) {
          pagination.value = response.pagination
        }
      }
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  function clearCurrentAnime() {
    currentAnime.value = null
  }

  return {
    // State
    animes,
    currentAnime,
    featuredAnimes,
    loading,
    error,
    pagination,
    // Getters
    hasMore,
    // Actions
    fetchAnimes,
    fetchAnimeById,
    fetchFeaturedAnimes,
    loadMore,
    clearCurrentAnime
  }
})
