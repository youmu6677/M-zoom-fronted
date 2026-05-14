// Re-export all types
export * from './anime'
export * from './community'

// User type definitions
export interface User {
  id: number
  username: string
  nickname: string
  avatar: string
  email: string
  role: 'user' | 'vip' | 'admin'
  favorites: number[]
  watchHistory: WatchRecord[]
  following: number[]
  createdAt: string
}

export interface WatchRecord {
  animeId: number
  episodeId: number
  progress: number // seconds watched
  duration: number
  lastWatched: string
  completed: boolean
}

export interface AuthState {
  user: User | null
  token: string | null
  isLoggedIn: boolean
}
