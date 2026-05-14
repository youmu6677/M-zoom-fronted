import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Post, PostComment, PostFilterParams, PostCategory, CreatePostParams } from '@/types/community'
import { communityApi } from '@/api/mock/communityApi'
import { useUserStore } from './userStore'

export const useCommunityStore = defineStore('community', () => {
  const userStore = useUserStore()

  // State
  const posts = ref<Post[]>([])
  const currentPost = ref<Post | null>(null)
  const comments = ref<PostComment[]>([])
  const commentsMap = ref<Record<number, PostComment[]>>({}) // 存储每个帖子的评论
  const loading = ref(false)
  const commentsLoading = ref(false)
  const error = ref<string | null>(null)
  const pagination = ref({
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 0
  })
  const currentCategory = ref<PostCategory | null>(null)

  // Getters
  const hasMore = computed(() => pagination.value.page < pagination.value.totalPages)
  const fanartPosts = computed(() => posts.value.filter(p => p.category === 'fanart'))
  const discussionPosts = computed(() => posts.value.filter(p => p.category === 'discussion'))

  // Actions
  async function fetchPosts(params: PostFilterParams = {}) {
    loading.value = true
    error.value = null

    try {
      const response = await communityApi.getPosts({
        ...params,
        category: currentCategory.value || undefined
      })

      if (response.success) {
        if (params.page && params.page > 1) {
          posts.value = [...posts.value, ...response.data]
        } else {
          posts.value = response.data
        }

        if (response.pagination) {
          pagination.value = response.pagination
        }
      }
    } catch (e) {
      error.value = '获取帖子列表失败'
    } finally {
      loading.value = false
    }
  }

  async function fetchPostById(id: number) {
    loading.value = true
    error.value = null

    try {
      const response = await communityApi.getPostById(id)
      if (response.success && response.data) {
        currentPost.value = response.data
      } else {
        error.value = '帖子不存在'
      }
    } catch (e) {
      error.value = '获取帖子详情失败'
    } finally {
      loading.value = false
    }
  }

  async function fetchComments(postId: number) {
    commentsLoading.value = true

    try {
      const response = await communityApi.getComments(postId)
      if (response.success) {
        comments.value = response.data
        // 存储到 commentsMap
        commentsMap.value[postId] = response.data
      }
    } catch (e) {
      console.error('获取评论失败', e)
    } finally {
      commentsLoading.value = false
    }
  }

  async function createPost(params: CreatePostParams) {
    if (!userStore.isLoggedIn || !userStore.user) {
      return { success: false, message: '请先登录' }
    }

    try {
      const response = await communityApi.createPost(params, {
        id: userStore.user.id,
        username: userStore.user.username,
        nickname: userStore.user.nickname,
        avatar: userStore.user.avatar,
        role: userStore.user.role
      })

      if (response.success && response.data) {
        posts.value.unshift(response.data)
      }

      return response
    } catch (e) {
      return { success: false, message: '发布失败' }
    }
  }

  async function toggleLike(postId: number) {
    try {
      const response = await communityApi.toggleLike(postId)
      if (response.success && response.data) {
        // Update in posts list
        const post = posts.value.find(p => p.id === postId)
        if (post) {
          post.isLiked = response.data.liked
          post.likes = response.data.likes
        }
        // Update current post
        if (currentPost.value?.id === postId) {
          currentPost.value.isLiked = response.data.liked
          currentPost.value.likes = response.data.likes
        }
      }
      return response
    } catch (e) {
      return { success: false }
    }
  }

  async function toggleCollect(postId: number) {
    try {
      const response = await communityApi.toggleCollect(postId)
      if (response.success && response.data) {
        // Update in posts list
        const post = posts.value.find(p => p.id === postId)
        if (post) {
          post.isCollected = response.data.collected
        }
        // Update current post
        if (currentPost.value?.id === postId) {
          currentPost.value.isCollected = response.data.collected
        }
      }
      return response
    } catch (e) {
      return { success: false }
    }
  }

  async function addComment(postId: number, content: string, parentId?: number) {
    if (!userStore.isLoggedIn || !userStore.user) {
      return { success: false, message: '请先登录' }
    }

    try {
      const response = await communityApi.addComment(
        postId,
        content,
        {
          id: userStore.user.id,
          username: userStore.user.username,
          nickname: userStore.user.nickname,
          avatar: userStore.user.avatar,
          role: userStore.user.role
        },
        parentId
      )

      if (response.success && response.data) {
        comments.value.push(response.data)
        // 更新 commentsMap
        if (!commentsMap.value[postId]) {
          commentsMap.value[postId] = []
        }
        commentsMap.value[postId].push(response.data)
        // Update post comment count
        const post = posts.value.find(p => p.id === postId)
        if (post) {
          post.comments += 1
        }
        if (currentPost.value?.id === postId) {
          currentPost.value.comments += 1
        }
      }

      return response
    } catch (e) {
      return { success: false, message: '评论失败' }
    }
  }

  async function loadMore() {
    if (!hasMore.value || loading.value) return
    await fetchPosts({
      page: pagination.value.page + 1,
      pageSize: pagination.value.pageSize
    })
  }

  function setCategory(category: PostCategory | null) {
    currentCategory.value = category
    posts.value = []
    pagination.value = {
      page: 1,
      pageSize: 10,
      total: 0,
      totalPages: 0
    }
  }

  function clearCurrentPost() {
    currentPost.value = null
    comments.value = []
  }

  return {
    // State
    posts,
    currentPost,
    comments,
    commentsMap,
    loading,
    commentsLoading,
    error,
    pagination,
    currentCategory,
    // Getters
    hasMore,
    fanartPosts,
    discussionPosts,
    // Actions
    fetchPosts,
    fetchPostById,
    fetchComments,
    createPost,
    toggleLike,
    toggleCollect,
    addComment,
    loadMore,
    setCategory,
    clearCurrentPost
  }
})
