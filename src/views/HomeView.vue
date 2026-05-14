<template>
  <div class="home">
    <!-- Featured Banner -->
    <section class="featured-section" v-if="featuredAnimes.length > 0">
      <AnimeBanner :anime="featuredAnimes[0]" @play="handlePlay" />
    </section>

    <!-- Main Content -->
    <div class="home-container">
      <!-- Categories Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-section">
          <h3 class="sidebar-title">分类</h3>
          <ul class="category-list">
            <li v-for="cat in categories" :key="cat.id">
              <router-link
                :to="{ name: 'category', params: { name: cat.name } }"
                class="category-item"
              >
                <span class="category-icon">{{ cat.icon }}</span>
                <span class="category-name">{{ cat.name }}</span>
                <span class="category-count">{{ cat.count }}</span>
              </router-link>
            </li>
          </ul>
        </div>

        <div class="sidebar-section">
          <h3 class="sidebar-title">热门标签</h3>
          <div class="tag-cloud">
            <router-link
              v-for="tag in popularTags"
              :key="tag"
              :to="{ name: 'search', query: { tag } }"
              class="tag-item"
            >
              {{ tag }}
            </router-link>
          </div>
        </div>
      </aside>

      <!-- Main Content Area -->
      <main class="main-area">
        <!-- Latest Updates -->
        <section class="section">
          <div class="section-header">
            <h2 class="section-title">
              <span class="title-icon">🔥</span>
              近期更新
            </h2>
            <router-link to="/search?sort=updateTime" class="more-link">
              查看更多 →
            </router-link>
          </div>
          <AnimeList :animes="latestAnimes" :loading="loading" />
          <div class="load-more" v-if="hasMore && !loading">
            <button class="load-more-btn" @click="loadMore">加载更多</button>
          </div>
        </section>

        <!-- Popular -->
        <section class="section">
          <div class="section-header">
            <h2 class="section-title">
              <span class="title-icon">📈</span>
              人气推荐
            </h2>
            <router-link to="/ranking" class="more-link">
              排行榜 →
            </router-link>
          </div>
          <AnimeList :animes="popularAnimes" />
        </section>

        <!-- Airing -->
        <section class="section" v-if="airingAnimes.length > 0">
          <div class="section-header">
            <h2 class="section-title">
              <span class="title-icon">📺</span>
              正在热播
            </h2>
            <router-link to="/schedule" class="more-link">
              新番时间表 →
            </router-link>
          </div>
          <AnimeList :animes="airingAnimes" />
        </section>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAnimeStore } from '@/stores'
import { animeApi, categoryApi } from '@/api'
import type { Anime, Category } from '@/types'
import AnimeBanner from '@/components/anime/AnimeBanner.vue'
import AnimeList from '@/components/anime/AnimeList.vue'

const router = useRouter()
const animeStore = useAnimeStore()

const featuredAnimes = ref<Anime[]>([])
const latestAnimes = ref<Anime[]>([])
const popularAnimes = ref<Anime[]>([])
const airingAnimes = ref<Anime[]>([])
const categories = ref<Category[]>([])
const loading = ref(false)
const popularTags = ['热血', '恋爱', '奇幻', '战斗', '喜剧', '校园', '冒险', '悬疑']

const hasMore = computed(() => animeStore.hasMore)

onMounted(async () => {
  loading.value = true
  try {
    const [featured, latest, popular, airing, cats] = await Promise.all([
      animeApi.getFeaturedAnimes(),
      animeApi.getAnimeList({ page: 1, pageSize: 12 }),
      animeApi.getPopularAnimes(1, 6),
      animeApi.getAiringAnimes(),
      categoryApi.getCategories()
    ])

    if (featured.success) featuredAnimes.value = featured.data
    if (latest.success) latestAnimes.value = latest.data
    if (popular.success) popularAnimes.value = popular.data
    if (airing.success) airingAnimes.value = airing.data.slice(0, 6)
    if (cats.success) categories.value = cats.data
  } finally {
    loading.value = false
  }
})

async function loadMore() {
  const nextPage = (animeStore.pagination.page || 1) + 1
  const response = await animeApi.getAnimeList({ page: nextPage, pageSize: 12 })
  if (response.success) {
    latestAnimes.value = [...latestAnimes.value, ...response.data]
  }
}

function handlePlay(anime: Anime) {
  router.push({ name: 'anime-detail', params: { id: anime.id } })
}
</script>

<style scoped>
.home {
  min-height: 100vh;
}

.home-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 32px 24px;
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 32px;
}

/* Sidebar */
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.sidebar-section {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 20px;
}

.sidebar-title {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  margin: 0 0 16px 0;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.category-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.2s;
}

.category-item:hover {
  background: rgba(102, 126, 234, 0.2);
  color: #fff;
}

.category-icon {
  font-size: 16px;
}

.category-name {
  flex: 1;
  font-size: 14px;
}

.category-count {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.tag-cloud {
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

/* Main Area */
.main-area {
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 600;
  color: #fff;
  margin: 0;
}

.title-icon {
  font-size: 24px;
}

.more-link {
  color: rgba(255, 255, 255, 0.5);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.more-link:hover {
  color: #667eea;
}

.load-more {
  text-align: center;
  padding-top: 16px;
}

.load-more-btn {
  padding: 10px 32px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 24px;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.load-more-btn:hover {
  background: rgba(102, 126, 234, 0.3);
  border-color: #667eea;
}

@media (max-width: 1024px) {
  .home-container {
    grid-template-columns: 1fr;
  }

  .sidebar {
    display: none;
  }
}
</style>
