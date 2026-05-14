import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'

export const useUserStore = defineStore('user', () => {
  // State
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))
  const favorites = ref<number[]>([])

  // Getters
  const isLoggedIn = computed(() => !!token.value && !!user.value)
  const isVIP = computed(() => user.value?.role === 'vip' || user.value?.role === 'admin')
  const isAdmin = computed(() => user.value?.role === 'admin')

  // Actions
  function setToken(newToken: string | null) {
    token.value = newToken
    if (newToken) {
      localStorage.setItem('token', newToken)
    } else {
      localStorage.removeItem('token')
    }
  }

  function setUser(newUser: User | null) {
    user.value = newUser
    if (newUser) {
      favorites.value = newUser.favorites || []
    } else {
      favorites.value = []
    }
  }

  function addFavorite(animeId: number) {
    if (!favorites.value.includes(animeId)) {
      favorites.value.push(animeId)
      if (user.value) {
        user.value.favorites = favorites.value
      }
    }
  }

  function removeFavorite(animeId: number) {
    const index = favorites.value.indexOf(animeId)
    if (index > -1) {
      favorites.value.splice(index, 1)
      if (user.value) {
        user.value.favorites = favorites.value
      }
    }
  }

  function toggleFavorite(animeId: number) {
    if (isFavorited(animeId)) {
      removeFavorite(animeId)
    } else {
      addFavorite(animeId)
    }
  }

  function isFavorited(animeId: number): boolean {
    return favorites.value.includes(animeId)
  }

  function logout() {
    user.value = null
    token.value = null
    favorites.value = []
    localStorage.removeItem('token')
  }

  // Mock login for development
  async function mockLogin() {
    const mockUser: User = {
      id: 1,
      username: 'demo_user',
      nickname: '动漫爱好者',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
      email: 'demo@example.com',
      role: 'user',
      favorites: [1, 2, 3],
      watchHistory: [],
      following: [],
      createdAt: '2024-01-01T00:00:00Z'
    }
    setToken('mock_token_123456')
    setUser(mockUser)
  }

  return {
    // State
    user,
    token,
    favorites,
    // Getters
    isLoggedIn,
    isVIP,
    isAdmin,
    // Actions
    setToken,
    setUser,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorited,
    logout,
    mockLogin
  }
})
