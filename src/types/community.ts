// Community Space Types
import type { ApiResponse } from './anime'

export { type ApiResponse }

export type PostCategory = 'fanart' | 'discussion'

export type PostTag = '同人绘画' | '看番交流'

export interface Post {
  id: number
  title: string
  content: string
  author: PostAuthor
  category: PostCategory
  tags: string[]
  images?: string[]
  relatedAnimeId?: number
  relatedAnime?: {
    id: number
    title: string
  }
  likes: number
  views: number
  comments: number
  isLiked: boolean
  isCollected: boolean
  createdAt: string
  updatedAt: string
}

export interface PostAuthor {
  id: number
  username: string
  nickname: string
  avatar: string
  role: 'user' | 'vip' | 'admin'
}

export interface PostComment {
  id: number
  postId: number
  author: PostAuthor
  content: string
  likes: number
  isLiked: boolean
  parentId?: number
  replies?: PostComment[]
  createdAt: string
}

export interface PostFilterParams {
  category?: PostCategory
  page?: number
  pageSize?: number
  keyword?: string
  sortBy?: 'latest' | 'hot' | 'likes'
}

export interface CreatePostParams {
  title: string
  content: string
  category: PostCategory
  tags: string[]
  images?: string[]
  relatedAnimeId?: number
}
