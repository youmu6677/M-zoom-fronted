import type { Post, PostComment, PostFilterParams, CreatePostParams, ApiResponse } from '@/types/community'
// ApiResponse is re-exported from community.ts
import { mockPosts, mockComments } from './communityData'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// In-memory post store for CRUD operations
let posts = [...mockPosts]
let comments = [...mockComments]
let nextPostId = Math.max(...posts.map(p => p.id)) + 1
let nextCommentId = Math.max(...comments.map(c => c.id)) + 1

export const communityApi = {
  // Get posts with filters
  async getPosts(params: PostFilterParams = {}): Promise<ApiResponse<Post[]>> {
    await delay(300)

    let result = [...posts]

    // Filter by category
    if (params.category) {
      result = result.filter(p => p.category === params.category)
    }

    // Filter by keyword
    if (params.keyword) {
      const keyword = params.keyword.toLowerCase()
      result = result.filter(
        p =>
          p.title.toLowerCase().includes(keyword) ||
          p.content.toLowerCase().includes(keyword) ||
          p.tags.some(tag => tag.toLowerCase().includes(keyword))
      )
    }

    // Sort
    const sortBy = params.sortBy || 'latest'
    if (sortBy === 'latest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    } else if (sortBy === 'hot') {
      result.sort((a, b) => b.views - a.views)
    } else if (sortBy === 'likes') {
      result.sort((a, b) => b.likes - a.likes)
    }

    // Pagination
    const page = params.page || 1
    const pageSize = params.pageSize || 10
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

  // Get single post by ID
  async getPostById(id: number): Promise<ApiResponse<Post | null>> {
    await delay(200)
    const post = posts.find(p => p.id === id)
    if (post) {
      // Increment view count
      post.views += 1
    }
    return {
      success: !!post,
      data: post || null
    }
  },

  // Create new post
  async createPost(params: CreatePostParams, author: Post['author']): Promise<ApiResponse<Post>> {
    await delay(500)

    const newPost: Post = {
      id: nextPostId++,
      title: params.title,
      content: params.content,
      author,
      category: params.category,
      tags: params.tags,
      images: params.images || [],
      relatedAnimeId: params.relatedAnimeId,
      likes: 0,
      views: 0,
      comments: 0,
      isLiked: false,
      isCollected: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    posts.unshift(newPost)
    return {
      success: true,
      data: newPost,
      message: '发布成功'
    }
  },

  // Update post
  async updatePost(id: number, params: Partial<CreatePostParams>): Promise<ApiResponse<Post | null>> {
    await delay(300)

    const postIndex = posts.findIndex(p => p.id === id)
    if (postIndex === -1) {
      return { success: false, data: null, message: '帖子不存在' }
    }

    const updatedPost = {
      ...posts[postIndex],
      ...params,
      updatedAt: new Date().toISOString()
    }
    posts[postIndex] = updatedPost

    return {
      success: true,
      data: updatedPost,
      message: '更新成功'
    }
  },

  // Delete post
  async deletePost(id: number): Promise<ApiResponse<null>> {
    await delay(300)

    const postIndex = posts.findIndex(p => p.id === id)
    if (postIndex === -1) {
      return { success: false, data: null, message: '帖子不存在' }
    }

    posts.splice(postIndex, 1)
    // Also delete related comments
    comments = comments.filter(c => c.postId !== id)

    return {
      success: true,
      data: null,
      message: '删除成功'
    }
  },

  // Like/unlike post
  async toggleLike(postId: number): Promise<ApiResponse<{ liked: boolean; likes: number }>> {
    await delay(200)

    const post = posts.find(p => p.id === postId)
    if (!post) {
      return { success: false, data: { liked: false, likes: 0 }, message: '帖子不存在' }
    }

    post.isLiked = !post.isLiked
    post.likes += post.isLiked ? 1 : -1

    return {
      success: true,
      data: { liked: post.isLiked, likes: post.likes }
    }
  },

  // Collect/uncollect post
  async toggleCollect(postId: number): Promise<ApiResponse<{ collected: boolean }>> {
    await delay(200)

    const post = posts.find(p => p.id === postId)
    if (!post) {
      return { success: false, data: { collected: false }, message: '帖子不存在' }
    }

    post.isCollected = !post.isCollected

    return {
      success: true,
      data: { collected: post.isCollected }
    }
  },

  // Get comments for a post
  async getComments(postId: number): Promise<ApiResponse<PostComment[]>> {
    await delay(250)
    const postComments = comments.filter(c => c.postId === postId)
    return {
      success: true,
      data: postComments
    }
  },

  // Add comment
  async addComment(postId: number, content: string, author: PostComment['author'], parentId?: number): Promise<ApiResponse<PostComment>> {
    await delay(300)

    const newComment: PostComment = {
      id: nextCommentId++,
      postId,
      author,
      content,
      likes: 0,
      isLiked: false,
      parentId,
      createdAt: new Date().toISOString()
    }

    comments.push(newComment)

    // Update post comment count
    const post = posts.find(p => p.id === postId)
    if (post) {
      post.comments += 1
    }

    return {
      success: true,
      data: newComment,
      message: '评论成功'
    }
  },

  // Delete comment
  async deleteComment(commentId: number): Promise<ApiResponse<null>> {
    await delay(200)

    const commentIndex = comments.findIndex(c => c.id === commentId)
    if (commentIndex === -1) {
      return { success: false, data: null, message: '评论不存在' }
    }

    const comment = comments[commentIndex]
    comments.splice(commentIndex, 1)

    // Update post comment count
    const post = posts.find(p => p.id === comment.postId)
    if (post) {
      post.comments = Math.max(0, post.comments - 1)
    }

    return {
      success: true,
      data: null,
      message: '删除成功'
    }
  },

  // Get user's posts
  async getUserPosts(userId: number): Promise<ApiResponse<Post[]>> {
    await delay(300)
    const userPosts = posts.filter(p => p.author.id === userId)
    return {
      success: true,
      data: userPosts
    }
  }
}

export default communityApi
