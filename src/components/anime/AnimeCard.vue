<template>
  <router-link :to="{ name: 'anime-detail', params: { id: anime.id } }" class="anime-card">
    <div class="card-cover">
      <img :src="anime.cover" :alt="anime.title" class="cover-img" loading="lazy" />
      <div class="card-overlay">
        <span class="play-icon">▶</span>
      </div>
      <div class="card-badge" v-if="anime.status === 'airing'">
        <span class="badge-text">连载中</span>
      </div>
      <div class="card-rating">
        <span>⭐ {{ anime.rating.toFixed(1) }}</span>
      </div>
    </div>
    <div class="card-info">
      <h3 class="card-title">{{ anime.title }}</h3>
      <p class="card-subtitle">{{ anime.titleJp }}</p>
      <div class="card-meta">
        <span class="meta-item">
          <span class="meta-icon">📺</span>
          {{ anime.episodes }}话
        </span>
        <span class="meta-item">
          <span class="meta-icon">👁</span>
          {{ formatViews(anime.viewCount) }}
        </span>
      </div>
    </div>
  </router-link>
</template>

<script setup lang="ts">
import type { Anime } from '@/types'

defineProps<{
  anime: Anime
}>()

function formatViews(count: number): string {
  if (count >= 10000) {
    return (count / 10000).toFixed(1) + '万'
  }
  return count.toString()
}
</script>

<style scoped>
.anime-card {
  display: block;
  text-decoration: none;
  color: inherit;
  border-radius: 12px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.05);
  transition: transform 0.3s, box-shadow 0.3s;
}

.anime-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(102, 126, 234, 0.3);
}

.card-cover {
  position: relative;
  aspect-ratio: 3/4;
  overflow: hidden;
}

.cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.anime-card:hover .cover-img {
  transform: scale(1.1);
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.anime-card:hover .card-overlay {
  opacity: 1;
}

.play-icon {
  width: 56px;
  height: 56px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #667eea;
  padding-left: 4px;
}

.card-badge {
  position: absolute;
  top: 12px;
  left: 12px;
}

.badge-text {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: #fff;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
}

.card-rating {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.7);
  color: #ffd700;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.card-info {
  padding: 12px;
}

.card-title {
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  margin: 0 0 4px 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-subtitle {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  margin: 0 0 8px 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-meta {
  display: flex;
  gap: 12px;
}

.meta-item {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
  display: flex;
  align-items: center;
  gap: 4px;
}

.meta-icon {
  font-size: 10px;
}
</style>
