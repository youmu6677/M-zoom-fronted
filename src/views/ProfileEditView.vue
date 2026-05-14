<template>
  <div class="profile-edit">
    <div class="page-header">
      <button class="back-btn" @click="goBack">
        <span>‹</span>
        <span>返回</span>
      </button>
      <h1 class="page-title">编辑个人信息</h1>
    </div>

    <div class="edit-container">
      <!-- 头像 -->
      <div class="avatar-section">
        <div class="avatar-wrapper">
          <img :src="avatarPreview || form.avatar" alt="avatar" class="avatar-image" />
          <button class="avatar-edit-btn" @click="triggerFileInput">
            <span>📷</span>
          </button>
          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            style="display: none"
            @change="handleAvatarChange"
          />
        </div>
        <p class="avatar-hint">点击更换头像</p>
      </div>

      <!-- 表单 -->
      <div class="form-section">
        <div class="form-group">
          <label>用户名</label>
          <input
            v-model="form.username"
            type="text"
            class="form-input"
            placeholder="请输入用户名"
          />
          <p class="form-hint">用户名用于登录，不可更改</p>
        </div>

        <div class="form-group">
          <label>昵称</label>
          <input
            v-model="form.nickname"
            type="text"
            class="form-input"
            placeholder="请输入昵称"
          />
        </div>

        <div class="form-group">
          <label>邮箱</label>
          <input
            v-model="form.email"
            type="email"
            class="form-input"
            placeholder="请输入邮箱"
          />
        </div>

        <div class="form-group">
          <label>个人简介</label>
          <textarea
            v-model="form.bio"
            class="form-textarea"
            placeholder="介绍一下自己吧..."
            rows="4"
          ></textarea>
        </div>

        <div class="form-group">
          <label>性别</label>
          <div class="radio-group">
            <label class="radio-item">
              <input v-model="form.gender" type="radio" value="male" />
              <span class="radio-label">男</span>
            </label>
            <label class="radio-item">
              <input v-model="form.gender" type="radio" value="female" />
              <span class="radio-label">女</span>
            </label>
            <label class="radio-item">
              <input v-model="form.gender" type="radio" value="secret" />
              <span class="radio-label">保密</span>
            </label>
          </div>
        </div>

        <div class="form-group">
          <label>生日</label>
          <input
            v-model="form.birthday"
            type="date"
            class="form-input"
          />
        </div>

        <!-- 保存按钮 -->
        <div class="form-actions">
          <button class="cancel-btn" @click="goBack">取消</button>
          <button class="save-btn gradient-primary" :disabled="saving" @click="handleSave">
            {{ saving ? '保存中...' : '保存修改' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Toast 提示 -->
    <Transition name="toast">
      <div v-if="showToast" :class="['toast', toastType]">
        {{ toastMessage }}
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores'

const router = useRouter()
const userStore = useUserStore()

const fileInput = ref<HTMLInputElement | null>(null)
const avatarPreview = ref<string | null>(null)
const saving = ref(false)
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref<'success' | 'error'>('success')

const form = reactive({
  username: '',
  nickname: '',
  email: '',
  avatar: '',
  bio: '',
  gender: 'secret',
  birthday: ''
})

function goBack() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}

function triggerFileInput() {
  fileInput.value?.click()
}

function handleAvatarChange(e: Event) {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    avatarPreview.value = e.target?.result as string
    form.avatar = avatarPreview.value
  }
  reader.readAsDataURL(file)
}

async function handleSave() {
  if (!form.nickname.trim()) {
    showToastMessage('请输入昵称', 'error')
    return
  }

  saving.value = true

  try {
    // 模拟保存
    await new Promise(resolve => setTimeout(resolve, 800))

    if (userStore.user) {
      userStore.setUser({
        ...userStore.user,
        nickname: form.nickname,
        avatar: form.avatar || userStore.user.avatar,
        email: form.email
      })
    }

    showToastMessage('保存成功', 'success')
  } catch (error) {
    showToastMessage('保存失败', 'error')
  } finally {
    saving.value = false
  }
}

function showToastMessage(message: string, type: 'success' | 'error') {
  toastMessage.value = message
  toastType.value = type
  showToast.value = true

  setTimeout(() => {
    showToast.value = false
  }, 2000)
}

onMounted(() => {
  if (userStore.user) {
    form.username = userStore.user.username
    form.nickname = userStore.user.nickname
    form.email = userStore.user.email
    form.avatar = userStore.user.avatar
  }
})
</script>

<style scoped>
.profile-edit {
  max-width: 600px;
  margin: 0 auto;
  padding: 24px;
  padding-top: 88px;
  min-height: 100vh;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 32px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--text-secondary);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
}

.back-btn span:first-child {
  font-size: 18px;
  font-weight: bold;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.edit-container {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 32px;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 32px;
  padding-bottom: 32px;
  border-bottom: 1px solid var(--border-color);
}

.avatar-wrapper {
  position: relative;
  width: 120px;
  height: 120px;
}

.avatar-image {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--color-primary);
}

.avatar-edit-btn {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 36px;
  height: 36px;
  background: var(--color-primary);
  border: 3px solid var(--bg-main);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s;
}

.avatar-edit-btn:hover {
  transform: scale(1.1);
}

.avatar-edit-btn span {
  font-size: 16px;
}

.avatar-hint {
  margin: 12px 0 0;
  font-size: 13px;
  color: var(--text-muted);
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
}

.form-input,
.form-textarea {
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--text-primary);
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  font-family: inherit;
}

.form-input:focus,
.form-textarea:focus {
  border-color: var(--color-primary);
}

.form-input::placeholder,
.form-textarea::placeholder {
  color: var(--text-muted);
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.form-hint {
  font-size: 12px;
  color: var(--text-muted);
  margin: 0;
}

.radio-group {
  display: flex;
  gap: 24px;
}

.radio-item {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.radio-item input {
  width: 18px;
  height: 18px;
  accent-color: var(--color-primary);
}

.radio-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.cancel-btn {
  flex: 1;
  padding: 12px 24px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--text-secondary);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.cancel-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
}

.save-btn {
  flex: 1;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.save-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.save-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Toast */
.toast {
  position: fixed;
  top: 80px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  z-index: 2000;
}

.toast.success {
  background: rgba(34, 197, 94, 0.9);
  color: #fff;
}

.toast.error {
  background: rgba(239, 68, 68, 0.9);
  color: #fff;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, -20px);
}

@media (max-width: 640px) {
  .profile-edit {
    padding: 16px;
    padding-top: 80px;
  }

  .edit-container {
    padding: 20px;
  }
}
</style>
