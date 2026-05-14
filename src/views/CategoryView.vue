<template>
  <div class="category-page">
    <div class="category-container">
      <header class="category-header">
        <h1 class="category-name">{{ name }}</h1>
        <p class="category-desc">浏览所有 {{ name }} 类别的番剧</p>
      </header>

      <AnimeList :animes="animes" :loading="loading" />

      <div class="pagination" v-if="totalPages > 1">
        <button
          class="page-btn"
          :disabled="page === 1"
          @click="changePage(page - 1)"
        >
          上一页
        </button>
        <span class="page-info">{{ page }} / {{ totalPages }}</span>
        <button
          class="page-btn"
          :disabled="page === totalPages"
          @click="changePage(page + 1)"
        >
          下一页
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { animeApi } from '@/api'
import type { Anime } from '@/types'
import AnimeList from '@/components/anime/AnimeList.vue'

const props = defineProps<{
  name: string
}>()

const animes = ref<Anime[]>([])
const loading = ref(false)
const page = ref(1)
const pageSize = ref(12)
const total = ref(0)

const totalPages = computed(() => Math.ceil(total.value / pageSize.value))

onMounted(() => {
  fetchAnimes()
})

async function fetchAnimes() {
  loading.value = true
  try {
    const response = await animeApi.getAnimeList({
      categories: [props.name],
      page: page.value,
      pageSize: pageSize.value
    })
    if (response.success) {
      animes.value = response.data
      if (response.pagination) {
        total.value = response.pagination.total
      }
    }
  } finally {
    loading.value = false
  }
}

function changePage(newPage: number) {
  page.value = newPage
  fetchAnimes()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.category-page {
  min-height: 100vh;
  padding: 32px 0;
}

.category-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
}

.category-header {
  margin-bottom: 32px;
}

.category-name {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 8px 0;
}

.category-desc {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  margin: 0;
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 40px;
}

.page-btn {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.page-btn:hover:not(:disabled) {
  background: #667eea;
  border-color: #667eea;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
}
</style>
