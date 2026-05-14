<template>
  <header class="header">
    <div class="header-container">
      <div class="header-left">
        <router-link to="/" class="logo">
          <span class="logo-icon">🎬</span>
          <span class="logo-text gradient-text">M-Zoom</span>
        </router-link>

        <nav class="nav">
          <router-link to="/" class="nav-link" exact-active-class="active">首页</router-link>
          <router-link to="/ranking" class="nav-link" active-class="active">排行榜</router-link>
          <router-link to="/schedule" class="nav-link" active-class="active">新番时间</router-link>
          <router-link to="/community" class="nav-link community-link" active-class="active">
            <span class="nav-icon">💬</span>
            交流空间
          </router-link>
        </nav>
      </div>

      <div class="header-center">
        <div class="search-box">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜索番剧名称..."
            class="search-input"
            @keyup.enter="handleSearch"
          />
          <button class="search-btn gradient-primary" @click="handleSearch">
            <span>🔍</span>
          </button>
        </div>
      </div>

      <div class="header-right">
        <template v-if="userStore.isLoggedIn">
          <div class="user-menu" ref="menuRef">
            <button class="user-trigger" @click="themeStore.toggleDropdown">
              <img :src="userStore.user?.avatar" alt="avatar" class="user-avatar" />
              <span class="user-name">{{ userStore.user?.nickname }}</span>
              <span class="dropdown-arrow" :class="{ open: themeStore.isDropdownOpen }">▼</span>
            </button>

            <!-- 下拉菜单 -->
            <Transition name="dropdown">
              <div v-if="themeStore.isDropdownOpen" class="dropdown-menu">
                <!-- 用户信息区域 -->
                <div class="dropdown-user-info">
                  <img :src="userStore.user?.avatar" class="dropdown-avatar" />
                  <div class="dropdown-user-detail">
                    <span class="dropdown-nickname">{{ userStore.user?.nickname }}</span>
                    <span class="dropdown-role">{{ roleLabel }}</span>
                  </div>
                </div>

                <div class="dropdown-divider"></div>

                <!-- 菜单项 -->
                <button class="dropdown-item" @click="goToProfile">
                  <span class="item-icon">👤</span>
                  <span>个人信息</span>
                </button>

                <button class="dropdown-item" @click="goToFavorites">
                  <span class="item-icon">❤️</span>
                  <span>我的收藏</span>
                </button>

                <button class="dropdown-item" @click="goToHistory">
                  <span class="item-icon">📜</span>
                  <span>观看历史</span>
                </button>

                <div class="dropdown-divider"></div>

                <!-- 主题切换 -->
                <div class="dropdown-section">
                  <span class="section-label">切换主题</span>
                  <div class="theme-options">
                    <button
                      v-for="theme in themes"
                      :key="theme.value"
                      :class="['theme-btn', { active: themeStore.current === theme.value }]"
                      @click="themeStore.setTheme(theme.value)"
                    >
                      <span class="theme-icon">{{ theme.icon }}</span>
                      <span>{{ theme.label }}</span>
                    </button>
                  </div>
                </div>

                <div class="dropdown-divider"></div>

                <!-- 退出登录 -->
                <button class="dropdown-item logout" @click="handleLogout">
                  <span class="item-icon">🚪</span>
                  <span>退出登录</span>
                </button>
              </div>
            </Transition>
          </div>
        </template>
        <template v-else>
          <button class="login-btn gradient-primary" @click="handleLogin">登录</button>
        </template>
      </div>
    </div>
  </header>

  <!-- 点击空白关闭菜单 -->
  <Teleport to="body">
    <div
      v-if="themeStore.isDropdownOpen"
      class="dropdown-overlay"
      @click="themeStore.closeDropdown"
    ></div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore, useThemeStore } from '@/stores'
import type { Theme } from '@/stores/themeStore'

const router = useRouter()
const userStore = useUserStore()
const themeStore = useThemeStore()

const searchQuery = ref('')
const menuRef = ref<HTMLElement | null>(null)

const themes = [
  { value: 'dark' as Theme, label: '黑夜', icon: '🌙' },
  { value: 'pink' as Theme, label: '粉色', icon: '🌸' },
  { value: 'blue' as Theme, label: '蓝色', icon: '💙' }
]

const roleLabel = computed(() => {
  const role = userStore.user?.role
  switch (role) {
    case 'admin': return '管理员'
    case 'vip': return 'VIP会员'
    default: return '普通用户'
  }
})

function handleSearch() {
  if (searchQuery.value.trim()) {
    router.push({ name: 'search', query: { keyword: searchQuery.value } })
    searchQuery.value = ''
  }
}

function handleLogin() {
  userStore.mockLogin()
}

function goToProfile() {
  themeStore.closeDropdown()
  router.push('/profile/edit')
}

function goToFavorites() {
  themeStore.closeDropdown()
  router.push('/profile?tab=favorites')
}

function goToHistory() {
  themeStore.closeDropdown()
  router.push('/profile?tab=history')
}

function handleLogout() {
  themeStore.closeDropdown()
  userStore.logout()
  router.push('/')
}

// 点击外部关闭菜单
function handleClickOutside(e: MouseEvent) {
  if (menuRef.value && !menuRef.value.contains(e.target as Node)) {
    themeStore.closeDropdown()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: rgba(10, 10, 20, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-color);
  z-index: 1000;
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  height: 100%;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 32px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--text-primary);
}

.logo-icon {
  font-size: 28px;
}

.logo-text {
  font-size: 24px;
  font-weight: 700;
}

.gradient-text {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav {
  display: flex;
  gap: 8px;
}

.nav-link {
  padding: 8px 16px;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.2s;
}

.nav-link:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.1);
}

.nav-link.active {
  color: var(--color-primary);
  background: rgba(102, 126, 234, 0.15);
}

.community-link {
  display: flex;
  align-items: center;
  gap: 4px;
}

.community-link .nav-icon {
  font-size: 14px;
}

.header-center {
  flex: 1;
  max-width: 480px;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  width: 100%;
  padding: 10px 16px;
  padding-right: 44px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid var(--border-color);
  border-radius: 24px;
  color: var(--text-primary);
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
}

.search-input::placeholder {
  color: var(--text-muted);
}

.search-input:focus {
  border-color: var(--color-primary);
  background: rgba(255, 255, 255, 0.15);
}

.search-btn {
  position: absolute;
  right: 4px;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.search-btn:hover {
  transform: scale(1.05);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-menu {
  position: relative;
}

.user-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  border-radius: 24px;
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.2s;
}

.user-trigger:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: var(--color-primary);
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--color-primary);
}

.user-name {
  font-size: 14px;
  font-weight: 500;
}

.dropdown-arrow {
  font-size: 10px;
  color: var(--text-muted);
  transition: transform 0.2s;
  margin-left: 4px;
}

.dropdown-arrow.open {
  transform: rotate(180deg);
}

/* 下拉菜单 */
.dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 260px;
  background: rgba(16, 16, 28, 0.98);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  overflow: hidden;
  z-index: 1001;
}

.dropdown-user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.02);
}

.dropdown-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--color-primary);
}

.dropdown-user-detail {
  display: flex;
  flex-direction: column;
}

.dropdown-nickname {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.dropdown-role {
  font-size: 12px;
  color: var(--color-primary);
  margin-top: 2px;
}

.dropdown-divider {
  height: 1px;
  background: var(--border-color);
  margin: 4px 0;
}

.dropdown-section {
  padding: 12px 16px;
}

.section-label {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.theme-options {
  display: flex;
  gap: 8px;
}

.theme-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 8px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.theme-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: var(--color-primary);
}

.theme-btn.active {
  background: rgba(102, 126, 234, 0.15);
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.theme-icon {
  font-size: 20px;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 16px;
  background: none;
  border: none;
  color: var(--text-secondary);
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s;
}

.dropdown-item:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}

.dropdown-item.logout {
  color: #ef4444;
}

.dropdown-item.logout:hover {
  background: rgba(239, 68, 68, 0.1);
}

.item-icon {
  font-size: 16px;
  width: 20px;
  text-align: center;
}

/* 遮罩层 */
.dropdown-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
}

/* 动画 */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.login-btn {
  padding: 8px 20px;
  border: none;
  border-radius: 20px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

@media (max-width: 768px) {
  .nav {
    display: none;
  }

  .header-center {
    max-width: 280px;
  }

  .user-name {
    display: none;
  }
}
</style>
