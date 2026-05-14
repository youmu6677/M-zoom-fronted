<template>
  <div class="anime-detail" v-if="anime">
    <!-- Banner -->
    <AnimeBanner :anime="anime" @play="handlePlay" />

    <!-- Content -->
    <div class="detail-container">
      <!-- Main Content -->
      <div class="detail-main">
        <!-- Episodes -->
        <section class="section">
          <h2 class="section-title">选集播放</h2>
          <div class="episodes-grid">
            <button
              v-for="ep in episodeList"
              :key="ep.id"
              class="episode-btn"
              :class="{ active: currentEpisode === ep.episodeNumber }"
            >
              {{ ep.episodeNumber }}
            </button>
          </div>
        </section>

        <!-- Characters -->
        <section class="section" v-if="anime.characters.length > 0">
          <h2 class="section-title">角色介绍</h2>
          <div class="characters-grid">
            <div
              v-for="char in anime.characters"
              :key="char.id"
              class="character-card"
            >
              <img :src="char.avatar" :alt="char.name" class="character-avatar" />
              <div class="character-info">
                <h4 class="character-name">{{ char.name }}</h4>
                <p class="character-name-jp">{{ char.nameJp }}</p>
                <span class="character-role" :class="char.role">
                  {{ getRoleText(char.role) }}
                </span>
              </div>
            </div>
          </div>
        </section>

        <!-- Comments -->
        <section class="section">
          <h2 class="section-title">评论 ({{ anime.comments.length }})</h2>
          <div class="comments-list">
            <div
              v-for="comment in anime.comments"
              :key="comment.id"
              class="comment-item"
            >
              <img :src="comment.userAvatar" :alt="comment.userName" class="comment-avatar" />
              <div class="comment-content">
                <div class="comment-header">
                  <span class="comment-user">{{ comment.userName }}</span>
                  <span class="comment-rating">⭐ {{ comment.rating }}</span>
                  <span class="comment-date">{{ formatDate(comment.createdAt) }}</span>
                </div>
                <p class="comment-text">{{ comment.content }}</p>
                <div class="comment-actions">
                  <button class="action-btn">
                    <span>👍</span> {{ comment.likes }}
                  </button>
                  <button class="action-btn">回复</button>
                </div>
              </div>
            </div>
            <div v-if="anime.comments.length === 0" class="empty-comments">
              暂无评论，快来发表第一条评论吧
            </div>
          </div>
        </section>
      </div>

      <!-- Sidebar -->
      <aside class="detail-sidebar">
        <!-- Info -->
        <div class="info-card">
          <h3 class="info-title">基本信息</h3>
          <ul class="info-list">
            <li class="info-item">
              <span class="info-label">别名</span>
              <span class="info-value">{{ anime.titleJp }}</span>
            </li>
            <li class="info-item">
              <span class="info-label">类型</span>
              <span class="info-value">{{ anime.categories.join(' / ') }}</span>
            </li>
            <li class="info-item">
              <span class="info-label">年份</span>
              <span class="info-value">{{ anime.publishYear }}</span>
            </li>
            <li class="info-item">
              <span class="info-label">状态</span>
              <span class="info-value status-badge" :class="anime.status">
                {{ anime.status === 'airing' ? '连载中' : anime.status === 'finished' ? '已完结' : '即将播出' }}
              </span>
            </li>
            <li class="info-item">
              <span class="info-label">集数</span>
              <span class="info-value">{{ anime.episodes }}</span>
            </li>
            <li class="info-item">
              <span class="info-label">单集时长</span>
              <span class="info-value">{{ anime.duration }}分钟</span>
            </li>
            <li class="info-item">
              <span class="info-label">制作公司</span>
              <span class="info-value">{{ anime.studios.join(' / ') }}</span>
            </li>
            <li class="info-item">
              <span class="info-label">导演</span>
              <span class="info-value">{{ anime.directors.join(' / ') }}</span>
            </li>
          </ul>
        </div>

        <!-- Tags -->
        <div class="info-card">
          <h3 class="info-title">标签</h3>
          <div class="tags-list">
            <router-link
              v-for="tag in anime.tags"
              :key="tag"
              :to="{ name: 'search', query: { tag } }"
              class="tag-item"
            >
              {{ tag }}
            </router-link>
          </div>
        </div>

        <!-- Related -->
        <div class="info-card" v-if="relatedAnimes.length > 0">
          <h3 class="info-title">相关推荐</h3>
          <div class="related-list">
            <router-link
              v-for="relAnime in relatedAnimes"
              :key="relAnime.id"
              :to="{ name: 'anime-detail', params: { id: relAnime.id } }"
              class="related-item"
            >
              <img :src="relAnime.cover" :alt="relAnime.title" />
              <div class="related-info">
                <span class="related-title">{{ relAnime.title }}</span>
                <span class="related-rating">⭐ {{ relAnime.rating.toFixed(1) }}</span>
              </div>
            </router-link>
          </div>
        </div>
      </aside>
    </div>
  </div>

  <div class="loading-state" v-else-if="loading">
    <div class="loader"></div>
    <p>加载中...</p>
  </div>

  <div class="error-state" v-else>
    <h2>番剧不存在</h2>
    <router-link to="/" class="back-home">返回首页</router-link>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { animeApi } from '@/api'
import type { Anime } from '@/types'
import AnimeBanner from '@/components/anime/AnimeBanner.vue'

const props = defineProps<{
  id: string
}>()

const router = useRouter()

const anime = ref<Anime | null>(null)
const relatedAnimes = ref<Anime[]>([])
const loading = ref(false)

const currentEpisode = ref(1)

const episodeList = computed(() => {
  const list = []
  for (let i = 1; i <= (anime.value?.episodes || 0); i++) {
    list.push({
      id: i,
      animeId: anime.value?.id || 0,
      episodeNumber: i,
      title: `第${i}话`,
      cover: '',
      duration: anime.value?.duration || 24,
      views: 0,
      releaseDate: ''
    })
  }
  return list
})

onMounted(async () => {
  loading.value = true
  try {
    const id = Number(props.id)
    const [animeRes, relatedRes] = await Promise.all([
      animeApi.getAnimeById(id),
      animeApi.getRelatedAnimes(id)
    ])

    if (animeRes.success && animeRes.data) {
      anime.value = animeRes.data
    }

    if (relatedRes.success) {
      relatedAnimes.value = relatedRes.data.slice(0, 4)
    }
  } finally {
    loading.value = false
  }
})

function getRoleText(role: string): string {
  const map: Record<string, string> = {
    main: '主角',
    supporting: '配角',
    minor: '客串'
  }
  return map[role] || role
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function handlePlay(a: Anime) {
  router.push({ name: 'anime-detail', params: { id: a.id }, query: { ep: '1' } })
}
</script>

<style scoped>
.anime-detail {
  min-height: 100vh;
}

.detail-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 32px 24px;
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 32px;
}

.detail-main {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin: 0;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

/* Episodes */
.episodes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(60px, 1fr));
  gap: 8px;
}

.episode-btn {
  padding: 10px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.episode-btn:hover {
  background: rgba(102, 126, 234, 0.3);
  border-color: #667eea;
  color: #fff;
}

.episode-btn.active {
  background: #667eea;
  border-color: #667eea;
  color: #fff;
}

/* Characters */
.characters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.character-card {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
}

.character-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
}

.character-info {
  flex: 1;
}

.character-name {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  margin: 0 0 4px 0;
}

.character-name-jp {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  margin: 0 0 8px 0;
}

.character-role {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 500;
}

.character-role.main {
  background: rgba(102, 126, 234, 0.3);
  color: #667eea;
}

.character-role.supporting {
  background: rgba(255, 107, 107, 0.3);
  color: #ff6b6b;
}

.character-role.minor {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.6);
}

/* Comments */
.comments-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.comment-item {
  display: flex;
  gap: 16px;
}

.comment-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.comment-content {
  flex: 1;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.comment-user {
  font-weight: 600;
  color: #fff;
}

.comment-rating {
  color: #ffd700;
  font-size: 13px;
}

.comment-date {
  color: rgba(255, 255, 255, 0.4);
  font-size: 12px;
}

.comment-text {
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  line-height: 1.6;
  margin: 0 0 12px 0;
}

.comment-actions {
  display: flex;
  gap: 16px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.5);
  font-size: 13px;
  cursor: pointer;
  transition: color 0.2s;
}

.action-btn:hover {
  color: #667eea;
}

.empty-comments {
  text-align: center;
  padding: 40px;
  color: rgba(255, 255, 255, 0.5);
}

/* Sidebar */
.detail-sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.info-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 20px;
}

.info-title {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  margin: 0 0 16px 0;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.info-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.info-label {
  color: rgba(255, 255, 255, 0.5);
  font-size: 13px;
}

.info-value {
  color: rgba(255, 255, 255, 0.9);
  font-size: 13px;
  text-align: right;
  max-width: 180px;
}

.status-badge {
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 12px;
}

.status-badge.airing {
  background: rgba(102, 126, 234, 0.3);
  color: #667eea;
}

.status-badge.finished {
  background: rgba(76, 175, 80, 0.3);
  color: #4caf50;
}

.status-badge.upcoming {
  background: rgba(255, 152, 0, 0.3);
  color: #ff9800;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-item {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 12px;
  text-decoration: none;
  transition: all 0.2s;
}

.tag-item:hover {
  background: #667eea;
  color: #fff;
}

.related-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.related-item {
  display: flex;
  gap: 12px;
  text-decoration: none;
  padding: 8px;
  border-radius: 8px;
  transition: background 0.2s;
}

.related-item:hover {
  background: rgba(255, 255, 255, 0.05);
}

.related-item img {
  width: 60px;
  height: 80px;
  object-fit: cover;
  border-radius: 6px;
}

.related-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
}

.related-title {
  color: #fff;
  font-size: 14px;
}

.related-rating {
  color: #ffd700;
  font-size: 12px;
}

/* Loading & Error */
.loading-state,
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: rgba(255, 255, 255, 0.7);
}

.loader {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(102, 126, 234, 0.3);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.back-home {
  margin-top: 16px;
  padding: 10px 24px;
  background: #667eea;
  color: #fff;
  text-decoration: none;
  border-radius: 20px;
}

@media (max-width: 1024px) {
  .detail-container {
    grid-template-columns: 1fr;
  }
}
</style>
