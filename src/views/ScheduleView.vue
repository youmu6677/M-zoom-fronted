<template>
  <div class="schedule-page">
    <div class="schedule-container">
      <header class="schedule-header">
        <h1 class="page-title">新番时间表</h1>
        <p class="page-desc">每周番剧更新schedule</p>
      </header>

      <div class="week-tabs">
        <button
          v-for="day in weekDays"
          :key="day.value"
          class="tab-btn"
          :class="{ active: selectedDay === day.value }"
          @click="selectedDay = day.value"
        >
          {{ day.label }}
        </button>
      </div>

      <div class="schedule-list">
        <div v-if="airingAnimes.length === 0 && !loading" class="empty-state">
          暂无正在连载的番剧
        </div>

        <div
          v-for="anime in airingAnimes"
          :key="anime.id"
          class="schedule-item"
        >
          <div class="schedule-cover">
            <router-link :to="{ name: 'anime-detail', params: { id: anime.id } }">
              <img :src="anime.cover" :alt="anime.title" />
            </router-link>
          </div>
          <div class="schedule-info">
            <router-link :to="{ name: 'anime-detail', params: { id: anime.id } }" class="schedule-title">
              {{ anime.title }}
            </router-link>
            <p class="schedule-subtitle">{{ anime.titleJp }}</p>
            <div class="schedule-meta">
              <span class="episode-count">📺 {{ anime.episodes }}话</span>
              <span class="rating">⭐ {{ anime.rating.toFixed(1) }}</span>
            </div>
          </div>
          <div class="schedule-tags">
            <span v-for="tag in anime.tags.slice(0, 2)" :key="tag" class="tag">
              {{ tag }}
            </span>
          </div>
        </div>
      </div>

      <div class="loading-state" v-if="loading">
        <div class="loader"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { animeApi } from '@/api'
import type { Anime } from '@/types'

const airingAnimes = ref<Anime[]>([])
const loading = ref(false)
const selectedDay = ref(0)

const weekDays = [
  { label: '周日', value: 0 },
  { label: '周一', value: 1 },
  { label: '周二', value: 2 },
  { label: '周三', value: 3 },
  { label: '周四', value: 4 },
  { label: '周五', value: 5 },
  { label: '周六', value: 6 }
]

onMounted(() => {
  fetchAiringAnimes()
})

async function fetchAiringAnimes() {
  loading.value = true
  try {
    const response = await animeApi.getAiringAnimes()
    if (response.success) {
      airingAnimes.value = response.data
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.schedule-page {
  min-height: 100vh;
  padding: 32px 0;
}

.schedule-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 24px;
}

.schedule-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 8px 0;
}

.page-desc {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  margin: 0;
}

.week-tabs {
  display: flex;
  gap: 8px;
  background: rgba(255, 255, 255, 0.05);
  padding: 4px;
  border-radius: 12px;
  margin-bottom: 24px;
  overflow-x: auto;
}

.tab-btn {
  flex: 1;
  min-width: 80px;
  padding: 12px 16px;
  background: none;
  border: none;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.tab-btn:hover {
  color: #fff;
}

.tab-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.schedule-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.schedule-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  transition: background 0.2s;
}

.schedule-item:hover {
  background: rgba(255, 255, 255, 0.08);
}

.schedule-cover {
  width: 80px;
  height: 110px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.schedule-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.schedule-info {
  flex: 1;
}

.schedule-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  text-decoration: none;
  transition: color 0.2s;
}

.schedule-title:hover {
  color: #667eea;
}

.schedule-subtitle {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  margin: 4px 0 0 0;
}

.schedule-meta {
  display: flex;
  gap: 16px;
  margin-top: 8px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.rating {
  color: #ffd700;
}

.schedule-tags {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tag {
  padding: 4px 10px;
  background: rgba(102, 126, 234, 0.2);
  color: #667eea;
  border-radius: 12px;
  font-size: 12px;
}

.empty-state {
  text-align: center;
  padding: 64px;
  color: rgba(255, 255, 255, 0.5);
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
  .schedule-item {
    flex-wrap: wrap;
  }

  .schedule-cover {
    width: 60px;
    height: 80px;
  }

  .schedule-tags {
    flex-direction: row;
    width: 100%;
    margin-top: 8px;
  }
}
</style>
