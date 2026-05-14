<template>
  <div class="community-detail">
    <!-- 返回按钮 -->
    <div class="back-nav">
      <button class="back-btn" @click="goBack">
        <span class="back-icon">‹</span>
        <span>返回交流空间</span>
      </button>
    </div>

    <div v-if="communityStore.loading" class="loading-state">
      <div class="spinner"></div>
    </div>

    <div v-else-if="!post" class="not-found">
      <h2>帖子不存在</h2>
      <router-link to="/community" class="back-btn">返回交流空间</router-link>
    </div>

    <template v-else>
      <article class="post-detail">
        <header class="post-header">
          <div class="author-info">
            <img :src="post.author.avatar" :alt="post.author.nickname" class="author-avatar" />
            <div class="author-meta">
              <span class="author-name">{{ post.author.nickname }}</span>
              <span class="post-time">{{ formatDate(post.createdAt) }}</span>
            </div>
          </div>
          <span class="category-tag" :class="post.category">
            {{ post.category === 'fanart' ? '同人绘画' : '看番交流' }}
          </span>
        </header>

        <h1 class="post-title">{{ post.title }}</h1>

        <div v-if="post.images && post.images.length > 0" class="post-images">
          <img
            v-for="(img, index) in post.images"
            :key="index"
            :src="img"
            :alt="`图片 ${index + 1}`"
            class="post-image"
            @click="openImagePreview(index)"
          />
        </div>

        <div class="post-content">
          <p v-for="(line, i) in contentLines" :key="i">{{ line }}</p>
        </div>

        <div class="post-tags" v-if="post.tags.length > 0">
          <span v-for="tag in post.tags" :key="tag" class="tag">#{{ tag }}</span>
        </div>

        <div v-if="post.relatedAnime" class="related-anime">
          <span class="label">关联番剧：</span>
          <router-link :to="`/anime/${post.relatedAnime.id}`" class="anime-link">
            {{ post.relatedAnime.title }}
          </router-link>
        </div>

        <footer class="post-footer">
          <div class="actions">
            <button class="action-btn" :class="{ active: post.isLiked }" @click="handleLike">
              <span class="icon">{{ post.isLiked ? '❤️' : '🤍' }}</span>
              <span>{{ post.likes }} 点赞</span>
            </button>
            <button class="action-btn" :class="{ active: post.isCollected }" @click="handleCollect">
              <span class="icon">{{ post.isCollected ? '⭐' : '☆' }}</span>
              <span>收藏</span>
            </button>
          </div>
          <div class="views">
            <span>👁️ {{ post.views }} 阅读</span>
          </div>
        </footer>
      </article>

      <section class="comments-section">
        <h2 class="section-title">
          评论
          <span class="count">{{ post.comments }}</span>
        </h2>

        <div class="comment-form">
          <textarea
            v-model="commentContent"
            placeholder="写下你的评论..."
            class="comment-input"
            rows="3"
          ></textarea>
          <button class="comment-submit" :disabled="!commentContent.trim()" @click="submitComment">
            发布评论
          </button>
        </div>

        <div v-if="communityStore.commentsLoading" class="loading-comments">
          <div class="spinner small"></div>
        </div>

        <div v-else-if="communityStore.comments.length === 0" class="no-comments">
          还没有评论，快来抢沙发吧~
        </div>

        <div v-else class="comments-list">
          <div v-for="comment in communityStore.comments" :key="comment.id" class="comment">
            <img :src="comment.author.avatar" :alt="comment.author.nickname" class="comment-avatar" />
            <div class="comment-body">
              <div class="comment-header">
                <span class="comment-author">{{ comment.author.nickname }}</span>
                <span class="comment-time">{{ formatTime(comment.createdAt) }}</span>
              </div>
              <p class="comment-content">{{ comment.content }}</p>
            </div>
          </div>
        </div>
      </section>

      <Teleport to="body">
        <Transition name="fade">
          <div v-if="previewIndex !== null" class="image-preview" @click="closePreview">
            <button class="preview-close" @click="closePreview">×</button>
            <img :src="post.images![previewIndex]" alt="预览图片" class="preview-image" />
            <div class="preview-nav">
              <button v-if="previewIndex > 0" @click.stop="previewIndex--">‹</button>
              <span>{{ previewIndex + 1 }} / {{ post.images?.length || 0 }}</span>
              <button v-if="previewIndex < (post.images?.length || 0) - 1" @click.stop="previewIndex++">›</button>
            </div>
          </div>
        </Transition>
      </Teleport>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCommunityStore, useUserStore } from '@/stores'

const props = defineProps<{
  id: string
}>()

const route = useRoute()
const router = useRouter()
const communityStore = useCommunityStore()
const userStore = useUserStore()

const commentContent = ref('')
const previewIndex = ref<number | null>(null)

const post = computed(() => communityStore.currentPost)

const contentLines = computed(() => {
  if (!post.value) return []
  return post.value.content.split('\n').filter(line => line.trim())
})

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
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

async function handleLike() {
  if (post.value) {
    await communityStore.toggleLike(post.value.id)
  }
}

async function handleCollect() {
  if (post.value) {
    await communityStore.toggleCollect(post.value.id)
  }
}

async function submitComment() {
  if (!commentContent.value.trim() || !post.value) return

  if (!userStore.isLoggedIn) {
    alert('请先登录后再评论')
    return
  }

  await communityStore.addComment(post.value.id, commentContent.value.trim())
  commentContent.value = ''
}

function openImagePreview(index: number) {
  previewIndex.value = index
}

function closePreview() {
  previewIndex.value = null
}

function goBack() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/community')
  }
}

onMounted(async () => {
  const id = Number(props.id || route.params.id)
  await communityStore.fetchPostById(id)
  communityStore.fetchComments(id)
})
</script>

<style scoped>
.community-detail {
  max-width: 800px;
  margin: 0 auto;
  padding: 24px;
  padding-top: 88px;
  min-height: 100vh;
}

.back-nav {
  margin-bottom: 20px;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.back-icon {
  font-size: 20px;
  font-weight: bold;
  line-height: 1;
}

.loading-state {
  display: flex;
  justify-content: center;
  padding: 100px 0;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(255, 255, 255, 0.1);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.spinner.small {
  width: 20px;
  height: 20px;
  border-width: 2px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.not-found {
  text-align: center;
  padding: 100px 0;
}

.not-found h2 {
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 20px;
}

.back-btn {
  color: #667eea;
  text-decoration: none;
}

.post-detail {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 32px;
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.author-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(102, 126, 234, 0.5);
}

.author-meta {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-size: 15px;
  font-weight: 500;
  color: #fff;
}

.post-time {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
}

.category-tag {
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 13px;
  font-weight: 500;
}

.category-tag.fanart {
  background: rgba(102, 126, 234, 0.2);
  color: #7c8cf8;
}

.category-tag.discussion {
  background: rgba(236, 72, 153, 0.2);
  color: #f472b6;
}

.post-title {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px;
  line-height: 1.4;
}

.post-images {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
}

.post-image {
  max-width: 100%;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.2s;
}

.post-image:hover {
  transform: scale(1.02);
}

.post-content {
  color: rgba(255, 255, 255, 0.85);
  font-size: 15px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.post-content p {
  margin: 0 0 12px;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.tag {
  font-size: 13px;
  color: #667eea;
  background: rgba(102, 126, 234, 0.15);
  padding: 4px 12px;
  border-radius: 16px;
}

.related-anime {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
}

.related-anime .label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.anime-link {
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
}

.anime-link:hover {
  text-decoration: underline;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.actions {
  display: flex;
  gap: 16px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  border-color: rgba(255, 255, 255, 0.3);
  color: #fff;
}

.action-btn.active {
  border-color: #667eea;
  color: #667eea;
}

.views {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
}

.comments-section {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 24px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin: 0 0 20px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title .count {
  font-size: 14px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
}

.comment-form {
  margin-bottom: 24px;
}

.comment-input {
  width: 100%;
  padding: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: #fff;
  font-size: 14px;
  line-height: 1.6;
  resize: none;
  outline: none;
  font-family: inherit;
  margin-bottom: 12px;
}

.comment-input:focus {
  border-color: #667eea;
}

.comment-input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.comment-submit {
  padding: 10px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.comment-submit:hover:not(:disabled) {
  transform: translateY(-1px);
}

.comment-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.loading-comments {
  display: flex;
  justify-content: center;
  padding: 20px;
}

.no-comments {
  text-align: center;
  padding: 40px 0;
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.comment {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
}

.comment-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.comment-body {
  flex: 1;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.comment-author {
  font-size: 14px;
  font-weight: 500;
  color: #fff;
}

.comment-time {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.comment-content {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin: 0;
}

.image-preview {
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
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .community-detail {
    padding: 16px;
    padding-top: 80px;
  }

  .post-detail {
    padding: 20px;
  }

  .post-title {
    font-size: 20px;
  }
}
</style>
