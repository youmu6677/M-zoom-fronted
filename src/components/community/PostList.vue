<template>
  <div class="post-list">
    <div v-if="loading && posts.length === 0" class="loading-state">
      <div class="skeleton" v-for="i in 3" :key="i">
        <div class="skeleton-header"></div>
        <div class="skeleton-title"></div>
        <div class="skeleton-content"></div>
        <div class="skeleton-footer"></div>
      </div>
    </div>

    <div v-else-if="posts.length === 0" class="empty-state">
      <div class="empty-icon">📭</div>
      <h3>暂无内容</h3>
      <p>{{ emptyText }}</p>
    </div>

    <template v-else>
      <PostCard
        v-for="post in posts"
        :key="post.id"
        :post="post"
      />

      <div v-if="loading && posts.length > 0" class="loading-more">
        <div class="spinner"></div>
        <span>加载中...</span>
      </div>

      <div v-if="hasMore && !loading" class="load-more">
        <button class="load-more-btn" @click="$emit('load-more')">
          加载更多
        </button>
      </div>

      <div v-if="!hasMore && posts.length > 0" class="no-more">
        已加载全部内容
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { watch, onMounted } from 'vue'
import PostCard from './PostCard.vue'
import type { Post } from '@/types/community'
import { useCommunityStore } from '@/stores'

const props = defineProps<{
  posts: Post[]
  loading: boolean
  hasMore: boolean
  emptyText?: string
}>()

defineEmits<{
  'load-more': []
}>()

const communityStore = useCommunityStore()

// 加载每个帖子的评论
async function loadPostComments() {
  for (const post of props.posts) {
    if (!communityStore.commentsMap[post.id]) {
      await communityStore.fetchComments(post.id)
    }
  }
}

watch(() => props.posts, (newPosts) => {
  if (newPosts.length > 0) {
    loadPostComments()
  }
}, { immediate: true })

onMounted(() => {
  loadPostComments()
})
</script>

<style scoped>
.post-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.loading-state {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.skeleton {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 20px;
}

.skeleton-header {
  height: 36px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  margin-bottom: 12px;
  animation: pulse 1.5s infinite;
}

.skeleton-title {
  height: 24px;
  width: 70%;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  margin-bottom: 12px;
  animation: pulse 1.5s infinite;
}

.skeleton-content {
  height: 60px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  margin-bottom: 12px;
  animation: pulse 1.5s infinite;
}

.skeleton-footer {
  height: 30px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: rgba(255, 255, 255, 0.6);
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-state h3 {
  font-size: 18px;
  margin: 0 0 8px;
  color: #fff;
}

.empty-state p {
  font-size: 14px;
  margin: 0;
}

.loading-more {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 20px;
  color: rgba(255, 255, 255, 0.6);
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.load-more {
  display: flex;
  justify-content: center;
  padding: 20px;
}

.load-more-btn {
  padding: 12px 32px;
  background: rgba(102, 126, 234, 0.2);
  border: 1px solid rgba(102, 126, 234, 0.4);
  border-radius: 24px;
  color: #667eea;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.load-more-btn:hover {
  background: rgba(102, 126, 234, 0.3);
  border-color: #667eea;
}

.no-more {
  text-align: center;
  padding: 20px;
  color: rgba(255, 255, 255, 0.4);
  font-size: 13px;
}
</style>
