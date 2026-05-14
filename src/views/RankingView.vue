<template>
  <div class="ranking-page">
    <div class="ranking-container">
      <header class="ranking-header">
        <h1 class="page-title">排行榜</h1>
        <div class="ranking-tabs">
          <button
            v-for="tab in tabs"
            :key="tab.value"
            class="tab-btn"
            :class="{ active: activeTab === tab.value }"
            @click="changeTab(tab.value)"
          >
            {{ tab.label }}
          </button>
        </div>
      </header>

      <div class="ranking-list" v-if="!loading">
        <div
          v-for="(anime, index) in rankingAnimes"
          :key="anime.id"
          class="ranking-item"
        >
          <div class="ranking-position" :class="getRankClass(index)">
            {{ index + 1 }}
          </div>
          <router-link :to="{ name: 'anime-detail', params: { id: anime.id } }" class="ranking-cover">
            <img :src="anime.cover" :alt="anime.title" />
          </router-link>
          <div class="ranking-info">
            <router-link :to="{ name: 'anime-detail', params: { id: anime.id } }" class="ranking-title">
              {{ anime.title }}
            </router-link>
            <p class="ranking-subtitle">{{ anime.titleJp }}</p>
            <div class="ranking-meta">
              <span class="rating">⭐ {{ anime.rating.toFixed(1) }}</span>
              <span class="views">👁 {{ formatViews(anime.viewCount) }}</span>
              <span class="year">{{ anime.publishYear }}</span>
            </div>
            <div class="ranking-tags">
              <span v-for="tag in anime.tags.slice(0, 3)" :key="tag" class="tag">
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="loading-state" v-else>
        <div class="loader"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { rankingApi } from '@/api'
import type { Anime, Ranking } from '@/types'

const rankingAnimes = ref<Anime[]>([])
const loading = ref(false)
const activeTab = ref<Ranking['type']>('daily')

const tabs = [
  { label: '日榜', value: 'daily' as Ranking['type'] },
  { label: '周榜', value: 'weekly' as Ranking['type'] },
  { label: '月榜', value: 'monthly' as Ranking['type'] },
  { label: '总榜', value: 'all' as Ranking['type'] }
]

onMounted(() => {
  fetchRanking()
})

async function fetchRanking() {
  loading.value = true
  try {
    const response = await rankingApi.getRankingAnimes(activeTab.value, 20)
    if (response.success) {
      rankingAnimes.value = response.data
    }
  } finally {
    loading.value = false
  }
}

function changeTab(tab: Ranking['type']) {
  activeTab.value = tab
  fetchRanking()
}

function getRankClass(index: number): string {
  if (index === 0) return 'gold'
  if (index === 1) return 'silver'
  if (index === 2) return 'bronze'
  return ''
}

function formatViews(count: number): string {
  if (count >= 10000) {
    return (count / 10000).toFixed(1) + '万'
  }
  return count.toString()
}
</script>

<style scoped>
.ranking-page {
  min-height: 100vh;
  padding: 32px 0;
}

.ranking-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 24px;
}

.ranking-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px 0;
}

.ranking-tabs {
  display: flex;
  gap: 8px;
  background: rgba(255, 255, 255, 0.05);
  padding: 4px;
  border-radius: 12px;
  width: fit-content;
}

.tab-btn {
  padding: 10px 24px;
  background: none;
  border: none;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-btn:hover {
  color: #fff;
}

.tab-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.ranking-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ranking-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  transition: background 0.2s;
}

.ranking-item:hover {
  background: rgba(255, 255, 255, 0.08);
}

.ranking-position {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  font-size: 20px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.7);
}

.ranking-position.gold {
  background: linear-gradient(135deg, #ffd700 0%, #ffb347 100%);
  color: #1a1a2e;
}

.ranking-position.silver {
  background: linear-gradient(135deg, #c0c0c0 0%, #a0a0a0 100%);
  color: #1a1a2e;
}

.ranking-position.bronze {
  background: linear-gradient(135deg, #cd7f32 0%, #b8860b 100%);
  color: #fff;
}

.ranking-cover {
  width: 80px;
  height: 110px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.ranking-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ranking-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ranking-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  text-decoration: none;
  transition: color 0.2s;
}

.ranking-title:hover {
  color: #667eea;
}

.ranking-subtitle {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  margin: 0;
}

.ranking-meta {
  display: flex;
  gap: 16px;
  margin-top: 4px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.rating {
  color: #ffd700;
}

.ranking-tags {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.tag {
  padding: 2px 8px;
  background: rgba(102, 126, 234, 0.2);
  color: #667eea;
  border-radius: 10px;
  font-size: 11px;
}

.loading-state {
  display: flex;
  justify-content: center;
  padding: 64px;
}

.loader {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(102, 126, 234, 0.3);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 600px) {
  .ranking-item {
    flex-wrap: wrap;
  }

  .ranking-position {
    width: 36px;
    height: 36px;
    font-size: 16px;
  }

  .ranking-cover {
    width: 60px;
    height: 80px;
  }
}
</style>
