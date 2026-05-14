<template>
  <div class="banner" :style="{ backgroundImage: `url(${anime.banner || anime.cover})` }">
    <div class="banner-overlay"></div>
    <div class="banner-content">
      <div class="banner-info">
        <div class="banner-tags">
          <span v-for="tag in anime.tags.slice(0, 3)" :key="tag" class="tag">
            {{ tag }}
          </span>
        </div>
        <h1 class="banner-title">{{ anime.title }}</h1>
        <p class="banner-subtitle">{{ anime.titleJp }}</p>
        <div class="banner-meta">
          <span class="meta-item">
            <span>⭐</span>
            {{ anime.rating.toFixed(1) }}
          </span>
          <span class="meta-divider">|</span>
          <span class="meta-item">{{ anime.publishYear }}</span>
          <span class="meta-divider">|</span>
          <span class="meta-item">{{ anime.episodes }}话</span>
          <span class="meta-divider">|</span>
          <span class="meta-item">{{ anime.status === 'airing' ? '连载中' : '已完结' }}</span>
        </div>
        <p class="banner-desc">{{ anime.description }}</p>
        <div class="banner-actions">
          <button class="action-btn primary" @click="handlePlay">
            <span>▶</span> 立即观看
          </button>
          <button class="action-btn secondary" @click="handleFavorite">
            <span>{{ isFavorited ? '❤️' : '🤍' }}</span>
            {{ isFavorited ? '已收藏' : '收藏' }}
          </button>
        </div>
      </div>
      <div class="banner-cover">
        <img :src="anime.cover" :alt="anime.title" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Anime } from '@/types'
import { useUserStore } from '@/stores'

const props = defineProps<{
  anime: Anime
}>()

const emit = defineEmits<{
  play: [anime: Anime]
}>()

const userStore = useUserStore()

const isFavorited = computed(() => userStore.isFavorited(props.anime.id))

function handlePlay() {
  emit('play', props.anime)
}

function handleFavorite() {
  userStore.toggleFavorite(props.anime.id)
}
</script>

<style scoped>
.banner {
  position: relative;
  height: 400px;
  background-size: cover;
  background-position: center;
  margin-top: -64px;
}

.banner-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(10, 10, 20, 0.3) 0%,
    rgba(10, 10, 20, 0.8) 70%,
    rgba(10, 10, 20, 1) 100%
  );
}

.banner-content {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  padding: 80px 24px 24px;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.banner-info {
  flex: 1;
  max-width: 700px;
}

.banner-tags {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.tag {
  background: rgba(102, 126, 234, 0.3);
  color: #667eea;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.banner-title {
  font-size: 36px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 4px 0;
}

.banner-subtitle {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.6);
  margin: 0 0 16px 0;
}

.banner-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.meta-divider {
  color: rgba(255, 255, 255, 0.3);
}

.banner-desc {
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  line-height: 1.6;
  margin: 0 0 20px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.banner-actions {
  display: flex;
  gap: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border: none;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.action-btn.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.action-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.5);
}

.action-btn.secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.action-btn.secondary:hover {
  background: rgba(255, 255, 255, 0.2);
}

.banner-cover {
  width: 200px;
  flex-shrink: 0;
}

.banner-cover img {
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}

@media (max-width: 768px) {
  .banner {
    height: auto;
    min-height: 500px;
  }

  .banner-content {
    flex-direction: column-reverse;
    align-items: flex-start;
    padding-top: 120px;
  }

  .banner-cover {
    width: 140px;
    margin-bottom: 16px;
  }

  .banner-title {
    font-size: 24px;
  }

  .banner-actions {
    flex-wrap: wrap;
  }
}
</style>
