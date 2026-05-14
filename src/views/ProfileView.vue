<template>
  <div class="profile-page">
    <div class="profile-container">
      <div class="profile-header">
        <img :src="user?.avatar" :alt="user?.nickname" class="profile-avatar" />
        <div class="profile-info">
          <h1 class="profile-name">{{ user?.nickname }}</h1>
          <p class="profile-email">{{ user?.email }}</p>
          <span class="profile-role" :class="user?.role">{{ getRoleText(user?.role) }}</span>
        </div>
        <button class="logout-btn" @click="handleLogout">退出登录</button>
      </div>

      <div class="profile-content">
        <section class="profile-section">
          <h2 class="section-title">我的收藏 ({{ favorites.length }})</h2>
          <div class="anime-grid" v-if="favoriteAnimes.length > 0">
            <AnimeCard v-for="anime in favoriteAnimes" :key="anime.id" :anime="anime" />
          </div>
          <p class="empty-text" v-else>暂无收藏</p>
        </section>

        <section class="profile-section">
          <h2 class="section-title">观看历史</h2>
          <p class="empty-text" v-if="watchHistory.length === 0">暂无观看记录</p>
          <div class="history-list" v-else>
            <div v-for="record in watchHistory" :key="record.animeId" class="history-item">
              <span class="history-anime">{{ record.animeId }}</span>
              <span class="history-progress">{{ record.progress }}%</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores'
import { animeApi } from '@/api'
import type { Anime, WatchRecord } from '@/types'
import AnimeCard from '@/components/anime/AnimeCard.vue'

const router = useRouter()
const userStore = useUserStore()

const favoriteAnimes = ref<Anime[]>([])
const loading = ref(false)

const user = computed(() => userStore.user)
const favorites = computed(() => userStore.favorites)
const watchHistory = computed<WatchRecord[]>(() => user.value?.watchHistory || [])

onMounted(async () => {
  if (favorites.value.length > 0) {
    loading.value = true
    try {
      const response = await animeApi.getAnimesByIds(favorites.value)
      if (response.success) {
        favoriteAnimes.value = response.data
      }
    } finally {
      loading.value = false
    }
  }
})

function getRoleText(role?: string): string {
  const map: Record<string, string> = {
    user: '普通用户',
    vip: 'VIP会员',
    admin: '管理员'
  }
  return map[role || ''] || '普通用户'
}

function handleLogout() {
  userStore.logout()
  router.push('/')
}
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  padding: 32px 0;
}

.profile-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 32px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  margin-bottom: 32px;
}

.profile-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #667eea;
}

.profile-info {
  flex: 1;
}

.profile-name {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 4px 0;
}

.profile-email {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  margin: 0 0 8px 0;
}

.profile-role {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.profile-role.user {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
}

.profile-role.vip {
  background: linear-gradient(135deg, #ffd700 0%, #ffb347 100%);
  color: #1a1a2e;
}

.profile-role.admin {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
  color: #fff;
}

.logout-btn {
  padding: 10px 20px;
  background: rgba(255, 107, 107, 0.2);
  border: 1px solid rgba(255, 107, 107, 0.3);
  border-radius: 8px;
  color: #ff6b6b;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.logout-btn:hover {
  background: rgba(255, 107, 107, 0.3);
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.profile-section {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 24px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin: 0 0 20px 0;
}

.anime-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 24px;
}

.empty-text {
  text-align: center;
  padding: 40px;
  color: rgba(255, 255, 255, 0.5);
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-item {
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.7);
}

.history-progress {
  color: #667eea;
}

@media (max-width: 600px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
  }

  .profile-avatar {
    width: 80px;
    height: 80px;
  }
}
</style>
