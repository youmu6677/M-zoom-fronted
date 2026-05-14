<template>
  <article class="post-card">
    <div class="post-header">
      <div class="author-info">
        <img :src="post.author.avatar" :alt="post.author.nickname" class="author-avatar" />
        <div class="author-meta">
          <span class="author-name">{{ post.author.nickname }}</span>
          <span class="post-time">{{ formatTime(post.createdAt) }}</span>
        </div>
      </div>
      <span class="category-tag" :class="post.category">
        {{ post.category === 'fanart' ? '同人绘画' : '看番交流' }}
      </span>
    </div>

    <h3 class="post-title" @click="goToDetail">{{ post.title }}</h3>

    <p class="post-content">{{ truncateContent(post.content) }}</p>

    <div v-if="post.images && post.images.length > 0" class="post-images">
      <div
        v-for="(img, index) in post.images.slice(0, 3)"
        :key="index"
        class="post-image"
        @click.stop="openPreview(index)"
      >
        <img :src="img" :alt="`图片 ${index + 1}`" loading="lazy" />
        <span v-if="post.images.length > 3 && index === 2" class="image-more">
          +{{ post.images.length - 3 }}
        </span>
      </div>
    </div>

    <div class="post-tags" v-if="post.tags.length > 0">
      <span v-for="tag in post.tags.slice(0, 3)" :key="tag" class="tag">#{{ tag }}</span>
    </div>

    <div class="post-footer">
      <div class="post-stats">
        <button class="stat-btn" :class="{ active: post.isLiked }" @click="handleLike">
          <span class="icon">{{ post.isLiked ? '❤️' : '🤍' }}</span>
          <span>{{ post.likes }}</span>
        </button>
        <button class="stat-btn" :class="{ active: showCommentInput }" @click="toggleCommentInput">
          <span class="icon">💬</span>
          <span>{{ post.comments }}</span>
        </button>
        <button class="stat-btn" :class="{ active: post.isCollected }" @click="handleCollect">
          <span class="icon">{{ post.isCollected ? '⭐' : '☆' }}</span>
          <span>{{ post.isCollected ? '已收藏' : '收藏' }}</span>
        </button>
      </div>
      <div class="post-views">
        <span>👁️ {{ formatViews(post.views) }}</span>
      </div>
    </div>

    <!-- 评论输入框 -->
    <Transition name="slide">
      <div v-if="showCommentInput" class="comment-input-area" @click.stop>
        <div class="comment-input-wrapper">
          <img v-if="userStore.user" :src="userStore.user.avatar" class="comment-avatar" />
          <div class="comment-input-box">
            <textarea
              ref="commentTextarea"
              v-model="commentContent"
              placeholder="写下你的评论..."
              class="comment-textarea"
              rows="2"
              @keydown.enter.exact.prevent="submitComment"
            ></textarea>
            <div class="comment-actions">
              <span class="comment-hint">按 Enter 发送</span>
              <button
                class="comment-submit-btn"
                :disabled="!commentContent.trim() || submitting"
                @click="submitComment"
              >
                {{ submitting ? '发送中...' : '发送' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- 热门评论预览 -->
    <div v-if="previewComments.length > 0" class="preview-comments" @click="goToDetail">
      <div class="preview-comments-header">
        <span>热门评论</span>
        <span class="view-more">查看全部 ›</span>
      </div>
      <div v-for="comment in previewComments" :key="comment.id" class="preview-comment">
        <img :src="comment.author.avatar" class="comment-user-avatar" />
        <div class="comment-content-wrapper">
          <span class="comment-user-name">{{ comment.author.nickname }}</span>
          <p class="comment-text">{{ comment.content }}</p>
          <div class="comment-meta">
            <span class="comment-likes">❤️ {{ comment.likes }}</span>
            <span class="comment-time">{{ formatTime(comment.createdAt) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 图片预览 -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="previewIndex !== null" class="image-preview-overlay" @click="closePreview">
          <button class="preview-close" @click="closePreview">×</button>
          <img :src="post.images![previewIndex]" class="preview-image" @click.stop />
          <div class="preview-nav">
            <button v-if="previewIndex > 0" @click.stop="previewIndex--">‹</button>
            <span>{{ previewIndex + 1 }} / {{ post.images?.length || 0 }}</span>
            <button v-if="previewIndex < (post.images?.length || 0) - 1" @click.stop="previewIndex++">›</button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </article>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import type { Post } from '@/types/community'
import { useCommunityStore, useUserStore } from '@/stores'

const props = defineProps<{
  post: Post
}>()

const router = useRouter()
const communityStore = useCommunityStore()
const userStore = useUserStore()

const showCommentInput = ref(false)
const commentContent = ref('')
const submitting = ref(false)
const previewIndex = ref<number | null>(null)
const commentTextarea = ref<HTMLTextAreaElement | null>(null)

// 获取预览评论（热度最高的3条 + 自己的评论）
const previewComments = computed(() => {
  const comments = communityStore.commentsMap[props.post.id] || []
  const top3 = [...comments]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 3)

  // 如果用户已登录且有自己的评论，添加到最后
  if (userStore.isLoggedIn && userStore.user) {
    const myComment = comments.find(c => c.author.id === userStore.user?.id)
    if (myComment && !top3.find(c => c.id === myComment.id)) {
      top3.push(myComment)
    }
  }

  return top3.slice(0, 4) // 最多显示4条
})

function goToDetail() {
  router.push({ name: 'community-detail', params: { id: props.post.id } })
}

async function handleLike() {
  if (!userStore.isLoggedIn) {
    userStore.mockLogin()
    return
  }
  await communityStore.toggleLike(props.post.id)
}

async function handleCollect() {
  if (!userStore.isLoggedIn) {
    userStore.mockLogin()
    return
  }
  await communityStore.toggleCollect(props.post.id)
}

function toggleCommentInput() {
  if (!userStore.isLoggedIn) {
    userStore.mockLogin()
    return
  }
  showCommentInput.value = !showCommentInput.value
  if (showCommentInput.value) {
    nextTick(() => {
      commentTextarea.value?.focus()
    })
  }
}

async function submitComment() {
  if (!commentContent.value.trim() || submitting.value) return

  submitting.value = true
  try {
    await communityStore.addComment(props.post.id, commentContent.value.trim())
    commentContent.value = ''
    showCommentInput.value = false
  } finally {
    submitting.value = false
  }
}

function openPreview(index: number) {
  previewIndex.value = index
}

function closePreview() {
  previewIndex.value = null
}

function truncateContent(content: string, maxLength = 120): string {
  if (content.length <= maxLength) return content
  return content.slice(0, maxLength) + '...'
}

function formatTime(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()

  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`

  return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
}

function formatViews(views: number): string {
  if (views >= 10000) {
    return (views / 10000).toFixed(1) + '万'
  }
  if (views >= 1000) {
    return (views / 1000).toFixed(1) + 'k'
  }
  return views.toString()
}
</script>

<style scoped>
.post-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s ease;
}

.post-card:hover {
  border-color: rgba(102, 126, 234, 0.5);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.author-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(102, 126, 234, 0.5);
}

.author-meta {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-size: 14px;
  font-weight: 500;
  color: #fff;
}

.post-time {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.category-tag {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.category-tag.fanart {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2));
  color: #7c8cf8;
  border: 1px solid rgba(102, 126, 234, 0.3);
}

.category-tag.discussion {
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(245, 158, 11, 0.2));
  color: #f472b6;
  border: 1px solid rgba(236, 72, 153, 0.3);
}

.post-title {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  margin: 0 0 8px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  cursor: pointer;
}

.post-title:hover {
  color: #667eea;
}

.post-content {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
  margin: 0 0 12px;
}

.post-images {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.post-image {
  position: relative;
  flex: 1;
  max-width: 33.33%;
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
}

.post-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s;
}

.post-image:hover img {
  transform: scale(1.05);
}

.image-more {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.tag {
  font-size: 12px;
  color: rgba(102, 126, 234, 0.8);
  background: rgba(102, 126, 234, 0.1);
  padding: 2px 8px;
  border-radius: 4px;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.post-stats {
  display: flex;
  gap: 16px;
}

.stat-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  padding: 6px 12px;
  border-radius: 6px;
}

.stat-btn:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
}

.stat-btn.active {
  color: #667eea;
  background: rgba(102, 126, 234, 0.15);
}

.stat-btn .icon {
  font-size: 14px;
}

.post-views {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

/* 评论输入框 */
.comment-input-area {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.comment-input-wrapper {
  display: flex;
  gap: 12px;
}

.comment-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.comment-input-box {
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  overflow: hidden;
}

.comment-textarea {
  width: 100%;
  padding: 10px 12px;
  background: none;
  border: none;
  color: #fff;
  font-size: 14px;
  line-height: 1.5;
  resize: none;
  outline: none;
  font-family: inherit;
}

.comment-textarea::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.comment-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.2);
}

.comment-hint {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.comment-submit-btn {
  padding: 6px 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 6px;
  color: #fff;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.comment-submit-btn:hover:not(:disabled) {
  transform: translateY(-1px);
}

.comment-submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 热门评论预览 */
.preview-comments {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  cursor: pointer;
}

.preview-comments-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

.view-more {
  color: #667eea;
  font-size: 12px;
}

.preview-comment {
  display: flex;
  gap: 10px;
  padding: 10px 0;
}

.preview-comment:not(:last-child) {
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
}

.comment-user-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.comment-content-wrapper {
  flex: 1;
  min-width: 0;
}

.comment-user-name {
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
}

.comment-text {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
  margin: 4px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.comment-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.comment-likes {
  color: rgba(255, 100, 100, 0.8);
}

/* 图片预览 */
.image-preview-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  padding: 40px;
}

.preview-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 50%;
  color: #fff;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.preview-close:hover {
  background: rgba(255, 255, 255, 0.2);
}

.preview-image {
  max-width: 90vw;
  max-height: 85vh;
  object-fit: contain;
  border-radius: 8px;
}

.preview-nav {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 20px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
}

.preview-nav button {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 50%;
  color: #fff;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.preview-nav button:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* 动画 */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
