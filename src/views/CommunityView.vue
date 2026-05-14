<template>
  <div class="community-view">
    <div class="community-header">
      <div class="header-content">
        <h1 class="page-title">交流空间</h1>
        <p class="page-desc">在这里分享你的创作，交流观番心得</p>
      </div>
      <button class="create-btn" @click="openEditor">
        <span>+</span> 发布内容
      </button>
    </div>

    <div class="category-tabs">
      <button
        :class="['tab', { active: activeTab === 'all' }]"
        @click="switchTab('all')"
      >
        全部
      </button>
      <button
        :class="['tab', 'fanart', { active: activeTab === 'fanart' }]"
        @click="switchTab('fanart')"
      >
        <span class="tab-icon">🎨</span> 同人绘画
      </button>
      <button
        :class="['tab', 'discussion', { active: activeTab === 'discussion' }]"
        @click="switchTab('discussion')"
      >
        <span class="tab-icon">💬</span> 看番交流
      </button>
    </div>

    <div class="sort-bar">
      <span class="sort-label">排序：</span>
      <button
        v-for="option in sortOptions"
        :key="option.value"
        :class="['sort-btn', { active: sortBy === option.value }]"
        @click="changeSort(option.value)"
      >
        {{ option.label }}
      </button>
    </div>

    <div class="posts-container">
      <PostList
        :posts="communityStore.posts"
        :loading="communityStore.loading"
        :has-more="communityStore.hasMore"
        :empty-text="emptyText"
        @load-more="loadMore"
      />
    </div>

    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showEditor" class="modal-overlay" @click.self="closeEditor">
          <PostEditor
            :initial-category="editorCategory"
            @close="closeEditor"
            @submit="handleSubmit"
          />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useCommunityStore } from '@/stores'
import PostList from '@/components/community/PostList.vue'
import PostEditor from '@/components/community/PostEditor.vue'
import type { PostCategory, CreatePostParams } from '@/types/community'

const communityStore = useCommunityStore()

const activeTab = ref<'all' | 'fanart' | 'discussion'>('all')
const sortBy = ref<'latest' | 'hot' | 'likes'>('latest')
const showEditor = ref(false)
const editorCategory = ref<PostCategory>('discussion')

const sortOptions = [
  { label: '最新', value: 'latest' as const },
  { label: '最热', value: 'hot' as const },
  { label: '最多点赞', value: 'likes' as const }
]

const emptyText = computed(() => {
  switch (activeTab.value) {
    case 'fanart':
      return '还没有同人绘画作品，发布第一张吧！'
    case 'discussion':
      return '还没有讨论帖，来发起一个话题吧！'
    default:
      return '还没有内容，快来发布吧！'
  }
})

function switchTab(tab: 'all' | 'fanart' | 'discussion') {
  activeTab.value = tab

  if (tab === 'all') {
    communityStore.setCategory(null)
  } else {
    communityStore.setCategory(tab)
  }

  communityStore.fetchPosts({ sortBy: sortBy.value })
}

function changeSort(sort: 'latest' | 'hot' | 'likes') {
  sortBy.value = sort
  communityStore.fetchPosts({ sortBy: sort })
}

function loadMore() {
  communityStore.loadMore()
}

function openEditor() {
  if (activeTab.value === 'fanart') {
    editorCategory.value = 'fanart'
  } else if (activeTab.value === 'discussion') {
    editorCategory.value = 'discussion'
  } else {
    editorCategory.value = 'discussion'
  }
  showEditor.value = true
}

function closeEditor() {
  showEditor.value = false
}

async function handleSubmit(params: CreatePostParams) {
  const result = await communityStore.createPost(params)
  if (result.success) {
    closeEditor()
  }
}

onMounted(() => {
  communityStore.fetchPosts({ sortBy: sortBy.value })
})
</script>

<style scoped>
.community-view {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px;
  padding-top: 88px;
  min-height: 100vh;
}

.community-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 8px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-desc {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.create-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 24px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.create-btn span {
  font-size: 18px;
}

.create-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
}

.category-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.tab:hover {
  border-color: rgba(255, 255, 255, 0.3);
  color: #fff;
}

.tab.active {
  background: rgba(102, 126, 234, 0.15);
  border-color: #667eea;
  color: #667eea;
}

.tab.fanart.active {
  background: rgba(102, 126, 234, 0.15);
  border-color: #667eea;
  color: #7c8cf8;
}

.tab.discussion.active {
  background: rgba(236, 72, 153, 0.15);
  border-color: #ec4899;
  color: #f472b6;
}

.tab-icon {
  font-size: 16px;
}

.sort-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.sort-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
}

.sort-btn {
  padding: 6px 14px;
  background: none;
  border: none;
  border-radius: 16px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.sort-btn:hover {
  color: #fff;
}

.sort-btn.active {
  background: rgba(102, 126, 234, 0.2);
  color: #667eea;
}

.posts-container {
  min-height: 400px;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 20px;
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .post-editor,
.modal-leave-to .post-editor {
  transform: scale(0.95);
}

@media (max-width: 640px) {
  .community-view {
    padding: 16px;
    padding-top: 80px;
  }

  .community-header {
    flex-direction: column;
    gap: 16px;
  }

  .create-btn {
    width: 100%;
    justify-content: center;
  }

  .category-tabs {
    overflow-x: auto;
    gap: 8px;
    padding-bottom: 16px;
  }

  .tab {
    padding: 8px 16px;
    font-size: 13px;
    white-space: nowrap;
  }
}
</style>
