<template>
  <div class="search-page">
    <div class="search-container">
      <header class="search-header">
        <h1 class="page-title">搜索</h1>
        <div class="search-bar">
          <input
            v-model="keyword"
            type="text"
            placeholder="输入关键词搜索番剧..."
            class="search-input"
            @keyup.enter="handleSearch"
          />
          <button class="search-btn" @click="handleSearch">搜索</button>
        </div>

        <div class="search-filters">
          <select v-model="selectedTag" class="filter-select" @change="handleSearch">
            <option value="">全部分类</option>
            <option v-for="tag in tags" :key="tag" :value="tag">{{ tag }}</option>
          </select>

          <select v-model="selectedStatus" class="filter-select" @change="handleSearch">
            <option value="">全部状态</option>
            <option value="airing">连载中</option>
            <option value="finished">已完结</option>
            <option value="upcoming">即将播出</option>
          </select>

          <select v-model="sortBy" class="filter-select" @change="handleSearch">
            <option value="viewCount">按热度</option>
            <option value="rating">按评分</option>
            <option value="publishYear">按年份</option>
            <option value="updateTime">最新更新</option>
          </select>
        </div>
      </header>

      <div class="search-results">
        <p class="results-count" v-if="keyword">找到 {{ total }} 个与 "{{ keyword }}" 相关的结果</p>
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
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { animeApi } from '@/api'
import type { Anime } from '@/types'
import { mockTags } from '@/api/mock/animeData'
import AnimeList from '@/components/anime/AnimeList.vue'

const route = useRoute()

const animes = ref<Anime[]>([])
const loading = ref(false)
const keyword = ref('')
const selectedTag = ref('')
const selectedStatus = ref('')
const sortBy = ref('viewCount')
const page = ref(1)
const pageSize = ref(12)
const total = ref(0)

const totalPages = computed(() => Math.ceil(total.value / pageSize.value))
const tags = mockTags

onMounted(() => {
  const queryKeyword = route.query.keyword as string
  const queryTag = route.query.tag as string

  if (queryKeyword) keyword.value = queryKeyword
  if (queryTag) selectedTag.value = queryTag

  fetchAnimes()
})

async function fetchAnimes() {
  loading.value = true
  try {
    const response = await animeApi.getAnimeList({
      keyword: keyword.value,
      tags: selectedTag.value ? [selectedTag.value] : [],
      status: selectedStatus.value as any || undefined,
      sortBy: sortBy.value as any,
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

function handleSearch() {
  page.value = 1
  fetchAnimes()
}

function changePage(newPage: number) {
  page.value = newPage
  fetchAnimes()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.search-page {
  min-height: 100vh;
  padding: 32px 0;
}

.search-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
}

.search-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px 0;
}

.search-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.search-input {
  flex: 1;
  padding: 14px 20px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  color: #fff;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.search-input:focus {
  border-color: #667eea;
}

.search-btn {
  padding: 14px 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 12px;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.search-btn:hover {
  transform: translateY(-2px);
}

.search-filters {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.filter-select {
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  outline: none;
  cursor: pointer;
}

.filter-select option {
  background: #1a1a2e;
  color: #fff;
}

.results-count {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  margin-bottom: 20px;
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
