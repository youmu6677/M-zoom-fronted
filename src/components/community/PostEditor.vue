<template>
  <div class="post-editor">
    <div class="editor-header">
      <h3>发布帖子</h3>
      <button class="close-btn" @click="$emit('close')">×</button>
    </div>

    <div class="editor-body">
      <div class="form-group">
        <label>标题</label>
        <input
          v-model="form.title"
          type="text"
          placeholder="给你的帖子起个标题吧~"
          class="input-title"
          maxlength="100"
        />
        <span class="char-count">{{ form.title.length }}/100</span>
      </div>

      <div class="form-group">
        <label>分类</label>
        <div class="category-select">
          <button
            :class="['category-btn', { active: form.category === 'fanart' }]"
            @click="form.category = 'fanart'"
          >
            🎨 同人绘画
          </button>
          <button
            :class="['category-btn', { active: form.category === 'discussion' }]"
            @click="form.category = 'discussion'"
          >
            💬 看番交流
          </button>
        </div>
      </div>

      <div class="form-group">
        <label>内容</label>
        <textarea
          v-model="form.content"
          placeholder="分享你的想法吧..."
          class="input-content"
          rows="8"
        ></textarea>
      </div>

      <div class="form-group">
        <label>标签（可选）</label>
        <div class="tags-input">
          <span
            v-for="(tag, index) in form.tags"
            :key="index"
            class="tag"
          >
            #{{ tag }}
            <button class="tag-remove" @click="removeTag(index)">×</button>
          </span>
          <input
            v-model="newTag"
            type="text"
            placeholder="添加标签"
            class="tag-input"
            @keydown.enter.prevent="addTag"
          />
        </div>
        <p class="hint">按回车添加标签，最多添加5个</p>
      </div>

      <div class="form-group">
        <label>添加图片（可选）</label>
        <div class="images-upload">
          <div v-for="(img, index) in form.images" :key="index" class="uploaded-image">
            <img :src="img" alt="上传图片" />
            <button class="remove-image" @click="removeImage(index)">×</button>
          </div>
          <button v-if="form.images.length < 9" class="add-image" @click="triggerFileInput">
            <span>+</span>
            <span>添加图片</span>
          </button>
          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            multiple
            style="display: none"
            @change="handleFileChange"
          />
        </div>
      </div>
    </div>

    <div class="editor-footer">
      <button class="cancel-btn" @click="$emit('close')">取消</button>
      <button
        class="submit-btn"
        :disabled="!canSubmit || submitting"
        @click="handleSubmit"
      >
        {{ submitting ? '发布中...' : '发布' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import type { CreatePostParams, PostCategory } from '@/types/community'

const emit = defineEmits<{
  close: []
  submit: [params: CreatePostParams]
}>()

const props = defineProps<{
  initialCategory?: PostCategory
}>()

const form = reactive({
  title: '',
  category: props.initialCategory || 'discussion',
  content: '',
  tags: [] as string[],
  images: [] as string[]
})

const newTag = ref('')
const submitting = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

const canSubmit = computed(() => {
  return form.title.trim() && form.content.trim()
})

function addTag() {
  const tag = newTag.value.trim()
  if (tag && !form.tags.includes(tag) && form.tags.length < 5) {
    form.tags.push(tag)
    newTag.value = ''
  }
}

function removeTag(index: number) {
  form.tags.splice(index, 1)
}

function triggerFileInput() {
  fileInput.value?.click()
}

function handleFileChange(e: Event) {
  const target = e.target as HTMLInputElement
  const files = target.files
  if (!files) return

  Array.from(files).forEach(file => {
    if (form.images.length >= 9) return

    const reader = new FileReader()
    reader.onload = (e) => {
      if (e.target?.result) {
        form.images.push(e.target.result as string)
      }
    }
    reader.readAsDataURL(file)
  })

  target.value = ''
}

function removeImage(index: number) {
  form.images.splice(index, 1)
}

async function handleSubmit() {
  if (!canSubmit.value || submitting.value) return

  submitting.value = true

  try {
    await new Promise(resolve => setTimeout(resolve, 500))

    emit('submit', {
      title: form.title.trim(),
      content: form.content.trim(),
      category: form.category,
      tags: form.tags,
      images: form.images
    })
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.post-editor {
  background: rgba(10, 10, 20, 0.98);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  max-width: 640px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.editor-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin: 0;
}

.close-btn {
  width: 32px;
  height: 32px;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 50%;
  color: #fff;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.editor-body {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
}

.form-group {
  margin-bottom: 20px;
  position: relative;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 8px;
}

.input-title {
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: #fff;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s;
}

.input-title:focus {
  border-color: #667eea;
}

.input-title::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.char-count {
  position: absolute;
  right: 12px;
  top: 42px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.category-select {
  display: flex;
  gap: 12px;
}

.category-btn {
  flex: 1;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.category-btn:hover {
  border-color: rgba(255, 255, 255, 0.3);
}

.category-btn.active {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.15);
  color: #667eea;
}

.input-content {
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  line-height: 1.6;
  resize: vertical;
  outline: none;
  transition: border-color 0.2s;
  font-family: inherit;
}

.input-content:focus {
  border-color: #667eea;
}

.input-content::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.tags-input {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  min-height: 48px;
  align-items: center;
}

.tags-input:focus-within {
  border-color: #667eea;
}

.tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: rgba(102, 126, 234, 0.2);
  border-radius: 4px;
  color: #7c8cf8;
  font-size: 13px;
}

.tag-remove {
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  padding: 0;
  font-size: 14px;
  opacity: 0.7;
}

.tag-remove:hover {
  opacity: 1;
}

.tag-input {
  flex: 1;
  min-width: 80px;
  background: none;
  border: none;
  color: #fff;
  font-size: 14px;
  outline: none;
}

.tag-input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.hint {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  margin: 6px 0 0;
}

.images-upload {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.uploaded-image {
  position: relative;
  width: 100px;
  height: 100px;
  border-radius: 8px;
  overflow: hidden;
}

.uploaded-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-image {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 24px;
  height: 24px;
  background: rgba(0, 0, 0, 0.7);
  border: none;
  border-radius: 50%;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-image {
  width: 100px;
  height: 100px;
  background: rgba(255, 255, 255, 0.05);
  border: 2px dashed rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.add-image span:first-child {
  font-size: 28px;
}

.add-image:hover {
  border-color: #667eea;
  color: #667eea;
}

.editor-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 20px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.cancel-btn {
  padding: 10px 24px;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s;
}

.cancel-btn:hover {
  background: rgba(255, 255, 255, 0.15);
}

.submit-btn {
  padding: 10px 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
