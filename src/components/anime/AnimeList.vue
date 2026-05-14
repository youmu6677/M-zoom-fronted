<template>
  <div class="anime-grid">
    <AnimeCard v-for="anime in animes" :key="anime.id" :anime="anime" />
    <div v-if="animes.length === 0 && !loading" class="empty-state">
      <p>暂无番剧</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Anime } from '@/types'
import AnimeCard from './AnimeCard.vue'

defineProps<{
  animes: Anime[]
  loading?: boolean
}>()
</script>

<style scoped>
.anime-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 24px;
}

.empty-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: 64px 24px;
  color: rgba(255, 255, 255, 0.5);
}

@media (max-width: 768px) {
  .anime-grid {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 16px;
  }
}
</style>
