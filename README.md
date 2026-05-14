# M-Zoom Anime - 动漫网站开发文档

## 项目简介

M-Zoom Anime 是一个基于 Vue 3 + TypeScript 构建的动漫在线观看平台，采用 Vite 作为构建工具，Mock 数据模拟后端接口，支持番剧浏览、搜索、排行榜、交流空间等功能。

> 当前为前端项目，后端接口使用 Mock 数据实现，可无缝对接真实 API。

---

## 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | Vue 3 | ^3.4.21 |
| 语言 | TypeScript | ^5.4.2 |
| 构建工具 | Vite | ^5.1.6 |
| 路由 | Vue Router | ^4.3.0 |
| 状态管理 | Pinia | ^2.1.7 |
| HTTP 客户端 | Axios | ^1.6.7 |
| 日期处理 | dayjs | ^1.11.10 |

---

## 项目结构

```
m-zoom-fronted/
├── src/
│   ├── api/                      # API 接口层
│   │   ├── mock/                 # Mock 数据服务
│   │   │   ├── animeData.ts      # 番剧 Mock 数据
│   │   │   ├── communityData.ts  # 交流空间 Mock 数据
│   │   │   ├── communityApi.ts   # 交流空间 API
│   │   │   └── index.ts          # Mock API 方法
│   │   ├── request.ts            # Axios 封装
│   │   └── index.ts              # API 统一导出
│   │
│   ├── assets/
│   │   └── styles/
│   │       └── main.css          # 全局样式 & CSS 变量
│   │
│   ├── components/               # 公共组件
│   │   ├── anime/
│   │   │   ├── AnimeBanner.vue   # 番剧横幅
│   │   │   ├── AnimeCard.vue     # 番剧卡片
│   │   │   └── AnimeList.vue     # 番剧列表网格
│   │   ├── community/
│   │   │   ├── PostCard.vue      # 帖子卡片
│   │   │   ├── PostList.vue      # 帖子列表
│   │   │   └── PostEditor.vue    # 帖子编辑器
│   │   └── common/
│   │       ├── AppHeader.vue     # 顶部导航
│   │       └── AppFooter.vue    # 底部信息
│   │
│   ├── router/
│   │   └── index.ts              # 路由配置
│   │
│   ├── stores/                   # Pinia 状态管理
│   │   ├── animeStore.ts         # 番剧状态
│   │   ├── userStore.ts          # 用户状态
│   │   ├── communityStore.ts     # 交流空间状态
│   │   ├── themeStore.ts         # 主题状态
│   │   └── index.ts
│   │
│   ├── types/                    # TypeScript 类型定义
│   │   ├── anime.ts              # 番剧相关类型
│   │   ├── community.ts          # 交流空间类型
│   │   └── index.ts              # 类型统一导出
│   │
│   ├── views/                    # 页面视图
│   │   ├── HomeView.vue          # 首页
│   │   ├── AnimeDetailView.vue   # 番剧详情
│   │   ├── SearchView.vue        # 搜索页
│   │   ├── RankingView.vue       # 排行榜
│   │   ├── CategoryView.vue       # 分类页
│   │   ├── ScheduleView.vue      # 新番时间表
│   │   ├── CommunityView.vue     # 交流空间列表
│   │   ├── CommunityDetailView.vue  # 交流空间详情
│   │   ├── ProfileView.vue       # 个人中心
│   │   ├── ProfileEditView.vue   # 个人信息编辑
│   │   └── NotFoundView.vue      # 404 页面
│   │
│   ├── App.vue                   # 根组件
│   └── main.ts                   # 应用入口
│
├── index.html
├── package.json
├── vite.config.ts               # Vite 配置
├── tsconfig.json                 # TypeScript 配置
├── tsconfig.node.json            # Node 环境 TypeScript 配置
└── SPEC.md                       # 项目规格说明
```

---

## 页面路由

| 路径 | 页面 | 说明 | 权限 |
|------|------|------|------|
| `/` | HomeView | 首页 | 公开 |
| `/anime/:id` | AnimeDetailView | 番剧详情 | 公开 |
| `/search` | SearchView | 搜索页 | 公开 |
| `/ranking` | RankingView | 排行榜 | 公开 |
| `/category/:name` | CategoryView | 分类页 | 公开 |
| `/schedule` | ScheduleView | 新番时间表 | 公开 |
| `/community` | CommunityView | 交流空间 | 公开 |
| `/community/:id` | CommunityDetailView | 帖子详情 | 公开 |
| `/profile` | ProfileView | 个人中心 | 需要登录 |
| `/profile/edit` | ProfileEditView | 个人信息编辑 | 需要登录 |
| `/*` | NotFoundView | 404 页面 | 公开 |

---

## 数据类型

### Anime（番剧）

```typescript
interface Anime {
  id: number                    // 番剧 ID
  title: string                 // 中文标题
  titleJp: string               // 日文标题
  cover: string                 // 封面图
  banner?: string               // 横幅图
  description: string           // 简介
  tags: string[]                // 标签
  rating: number                // 评分 (0-10)
  viewCount: number             // 浏览量
  publishYear: number           // 播出年份
  status: 'airing' | 'finished' | 'upcoming'  // 状态
  episodes: number              // 总集数
  duration: number              // 单集时长（分钟）
  studios: string[]             // 制作公司
  directors: string[]           // 导演
  categories: string[]          // 分类
  characters: Character[]        // 角色列表
  relatedAnimes: number[]       // 相关番剧 ID
  comments: Comment[]           // 评论列表
  createdAt: string             // 创建时间
  updatedAt: string             // 更新时间
}
```

### Character（角色）

```typescript
interface Character {
  id: number
  name: string                  // 角色名
  nameJp: string                // 日文名
  avatar: string               // 头像
  role: 'main' | 'supporting' | 'minor'  // 角色定位
  voiceActors: VoiceActor[]     // 配音演员
}
```

### AnimeEpisode（番剧剧集）

```typescript
interface AnimeEpisode {
  id: number
  animeId: number
  episodeNumber: number         // 集数
  title: string                 // 标题
  cover: string                 // 封面
  duration: number             // 时长（分钟）
  views: number                 // 播放量
  releaseDate: string           // 发布日期
}
```

### ApiResponse（统一响应格式）

```typescript
interface ApiResponse<T> {
  success: boolean              // 请求是否成功
  data: T                       // 数据
  message?: string              // 消息
  pagination?: {                // 分页信息
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}
```

---

## API 接口

Mock API 位于 `src/api/mock/index.ts`，所有方法均返回 `Promise<ApiResponse<T>>`。

### 番剧接口

```typescript
// 获取番剧列表（支持筛选、分页、排序）
animeApi.getAnimeList(params?: AnimeFilterParams): Promise<ApiResponse<Anime[]>>

// 获取番剧详情
animeApi.getAnimeById(id: number): Promise<ApiResponse<Anime | null>>

// 获取番剧剧集列表
animeApi.getAnimeEpisodes(animeId: number): Promise<ApiResponse<AnimeEpisode[]>>

// 根据 ID 列表获取番剧
animeApi.getAnimesByIds(ids: number[]): Promise<ApiResponse<Anime[]>>

// 获取相关推荐
animeApi.getRelatedAnimes(animeId: number): Promise<ApiResponse<Anime[]>>

// 获取精选番剧（评分 >= 9.0）
animeApi.getFeaturedAnimes(): Promise<ApiResponse<Anime[]>>

// 获取最新更新
animeApi.getLatestAnimes(page?: number, pageSize?: number): Promise<ApiResponse<Anime[]>>

// 获取人气排行
animeApi.getPopularAnimes(page?: number, pageSize?: number): Promise<ApiResponse<Anime[]>>

// 获取连载中的番剧
animeApi.getAiringAnimes(): Promise<ApiResponse<Anime[]>>
```

### 分类接口

```typescript
categoryApi.getCategories(): Promise<ApiResponse<Category[]>>
```

### 排行榜接口

```typescript
rankingApi.getRankings(type?: Ranking['type']): Promise<ApiResponse<Ranking[]>>

rankingApi.getRankingAnimes(type?: Ranking['type'], limit?: number): Promise<ApiResponse<Anime[]>>
```

### 交流空间接口

```typescript
// 获取帖子列表
communityApi.getPosts(params?: PostFilterParams): Promise<ApiResponse<Post[]>>

// 获取帖子详情
communityApi.getPostById(id: number): Promise<ApiResponse<Post | null>>

// 创建帖子
communityApi.createPost(params: CreatePostParams, author: PostAuthor): Promise<ApiResponse<Post>>

// 点赞/取消点赞
communityApi.toggleLike(postId: number): Promise<ApiResponse<{ liked: boolean; likes: number }>>

// 收藏/取消收藏
communityApi.toggleCollect(postId: number): Promise<ApiResponse<{ collected: boolean }>>

// 获取评论列表
communityApi.getComments(postId: number): Promise<ApiResponse<PostComment[]>>

// 添加评论
communityApi.addComment(postId: number, content: string, author: PostAuthor, parentId?: number): Promise<ApiResponse<PostComment>>
```

### 交流空间类型

```typescript
interface Post {
  id: number
  title: string                 // 标题
  content: string               // 内容
  author: PostAuthor            // 作者信息
  category: 'fanart' | 'discussion'  // 分类
  tags: string[]                // 标签
  images?: string[]             // 图片
  relatedAnimeId?: number       // 关联番剧 ID
  likes: number                // 点赞数
  views: number                // 浏览数
  comments: number             // 评论数
  isLiked: boolean             // 是否已点赞
  isCollected: boolean         // 是否已收藏
  createdAt: string
}

interface PostComment {
  id: number
  postId: number
  author: PostAuthor
  content: string
  likes: number
  isLiked: boolean
  parentId?: number
  replies?: PostComment[]
  createdAt: string
}

interface PostFilterParams {
  category?: 'fanart' | 'discussion'  // 分类筛选
  page?: number             // 页码
  pageSize?: number         // 每页数量
  keyword?: string          // 关键词
  sortBy?: 'latest' | 'hot' | 'likes'  // 排序方式
}
```

### 筛选参数

```typescript
interface AnimeFilterParams {
  page?: number                 // 页码
  pageSize?: number             // 每页数量
  keyword?: string              // 关键词
  tags?: string[]               // 标签筛选
  categories?: string[]         // 分类筛选
  status?: 'airing' | 'finished' | 'upcoming'  // 状态
  year?: number                 // 年份
  sortBy?: 'rating' | 'viewCount' | 'updateTime' | 'publishYear'
  sortOrder?: 'asc' | 'desc'
}
```

---

## 状态管理

### useAnimeStore

管理番剧相关状态和异步操作。

```typescript
const animeStore = useAnimeStore()

// State
animeStore.animes          // 番剧列表
animeStore.currentAnime    // 当前番剧详情
animeStore.featuredAnimes  // 精选番剧
animeStore.loading         // 加载状态
animeStore.error           // 错误信息
animeStore.pagination      // 分页信息

// Getters
animeStore.hasMore         // 是否有更多数据

// Actions
animeStore.fetchAnimes(params)      // 获取番剧列表
animeStore.fetchAnimeById(id)       // 获取番剧详情
animeStore.fetchFeaturedAnimes()   // 获取精选番剧
animeStore.loadMore(params)         // 加载更多
animeStore.clearCurrentAnime()      // 清除当前番剧
```

### useUserStore

管理用户状态和认证信息。

```typescript
const userStore = useUserStore()

// State
userStore.user             // 当前用户
userStore.token            // 认证 Token
userStore.favorites        // 收藏列表

// Getters
userStore.isLoggedIn       // 是否已登录
userStore.isVIP            // 是否 VIP
userStore.isAdmin          // 是否管理员

// Actions
userStore.setToken(token)           // 设置 Token
userStore.setUser(user)             // 设置用户
userStore.addFavorite(animeId)      // 添加收藏
userStore.removeFavorite(animeId)   // 移除收藏
userStore.toggleFavorite(animeId)   // 切换收藏状态
userStore.isFavorited(animeId)      // 是否已收藏
userStore.logout()                  // 退出登录
userStore.mockLogin()               // Mock 登录（开发用）
```

### useCommunityStore

管理交流空间帖子和评论状态。

```typescript
const communityStore = useCommunityStore()

// State
communityStore.posts           // 帖子列表
communityStore.currentPost      // 当前帖子
communityStore.comments         // 评论列表
communityStore.loading          // 加载状态
communityStore.pagination        // 分页信息
communityStore.currentCategory   // 当前分类

// Getters
communityStore.hasMore          // 是否有更多数据
communityStore.fanartPosts      // 同人绘画帖子
communityStore.discussionPosts  // 看番交流帖子

// Actions
communityStore.fetchPosts(params)        // 获取帖子列表
communityStore.fetchPostById(id)        // 获取帖子详情
communityStore.fetchComments(postId)     // 获取评论
communityStore.createPost(params)        // 创建帖子
communityStore.toggleLike(postId)        // 点赞/取消点赞
communityStore.toggleCollect(postId)     // 收藏/取消收藏
communityStore.addComment(postId, content, parentId?)  // 添加评论
communityStore.loadMore()                // 加载更多
communityStore.setCategory(category)     // 设置分类
communityStore.clearCurrentPost()        // 清除当前帖子
```

### useThemeStore

管理主题切换功能，支持黑夜、粉色、蓝色三种主题。

```typescript
const themeStore = useThemeStore()

// State
themeStore.current              // 当前主题 ('dark' | 'pink' | 'blue')
themeStore.isDropdownOpen       // 主题下拉菜单是否展开

// Actions
themeStore.setTheme(theme)      // 设置主题
themeStore.toggleDropdown()     // 切换下拉菜单
themeStore.closeDropdown()     // 关闭下拉菜单
themeStore.getThemeConfig(theme)  // 获取主题配置

// 主题配置
interface ThemeConfig {
  name: string
  label: string
  icon: string
  colors: {
    primary: string
    primaryDark: string
    primaryLight: string
    secondary: string
    bg: string
    bgCard: string
    text: string
    textSecondary: string
    textMuted: string
    border: string
    accent: string
  }
}
```

---

## 组件说明

### AnimeBanner.vue

番剧横幅展示组件，用于首页精选推荐区域。

**Props:**
- `anime: Anime` — 番剧数据

**Events:**
- `play(anime: Anime)` — 点击播放按钮

### AnimeCard.vue

番剧卡片组件，用于列表展示。

**Props:**
- `anime: Anime` — 番剧数据

### AnimeList.vue

番剧列表网格组件。

**Props:**
- `animes: Anime[]` — 番剧数组
- `loading?: boolean` — 加载状态

### AppHeader.vue

顶部导航组件，包含 Logo、导航菜单、搜索框、用户菜单。包含「交流空间」入口。

### AppFooter.vue

底部信息组件，包含快速链接、分类导航、版权信息。

### PostCard.vue

交流空间帖子卡片组件。

**Props:**
- `post: Post` — 帖子数据

### PostList.vue

交流空间帖子列表组件，支持加载更多。

**Props:**
- `posts: Post[]` — 帖子数组
- `loading: boolean` — 加载状态
- `hasMore: boolean` — 是否有更多

**Events:**
- `load-more` — 加载更多事件

### PostEditor.vue

交流空间帖子编辑器组件，用于发布新帖子。

**Props:**
- `initialCategory?: 'fanart' | 'discussion'` — 初始分类

**Events:**
- `close` — 关闭编辑器
- `submit(params: CreatePostParams)` — 提交帖子

---

## 全局样式

样式系统基于 CSS 变量，定义在 `src/assets/styles/main.css`。

### 颜色变量

```css
--color-primary: #667eea;          /* 主色 */
--color-primary-dark: #5a67d8;
--color-primary-light: #7c8cf8;
--color-secondary: #764ba2;         /* 辅助色 */

--bg-dark: #0a0a14;                /* 背景色 */
--bg-card: rgba(255,255,255,0.05);  /* 卡片背景 */

--text-primary: #ffffff;
--text-secondary: rgba(255,255,255,0.7);
--text-muted: rgba(255,255,255,0.5);

--color-rating: #ffd700;            /* 评分金色 */
```

### 间距系统

```css
--space-xs: 4px;
--space-sm: 8px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 32px;
--space-2xl: 48px;
```

### 圆角

```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-full: 9999px;
```

---

## 开发命令

```bash
# 安装依赖
npm install

# 开发模式（启动本地服务）
npm run dev

# 类型检查
npm run typecheck

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

---

## 接入真实 API

当后端接口准备就绪后，按以下步骤替换 Mock 接口：

### 1. 配置 Base URL

在 `.env` 或 `.env.development` 文件中配置：

```env
VITE_API_BASE_URL=https://api.example.com
```

### 2. 创建真实 API 模块

在 `src/api/` 下创建对应的 API 文件，例如 `src/api/anime.ts`：

```typescript
import request from './request'
import type { Anime, AnimeFilterParams, ApiResponse } from '@/types'

export const animeApi = {
  getAnimeList: (params: AnimeFilterParams = {}) =>
    request.get<ApiResponse<Anime[]>>('/animes', { params }),

  getAnimeById: (id: number) =>
    request.get<ApiResponse<Anime>>(`/animes/${id}`),

  // ... 其他接口
}
```

### 3. 更新 API 导出

修改 `src/api/index.ts`，导出真实 API：

```typescript
// 注释或删除 Mock 导出
// export { animeApi, categoryApi, rankingApi } from './mock'

// 导出真实 API
export { animeApi } from './anime'
export { categoryApi } from './category'
export { rankingApi } from './ranking'
```

---

## Mock 数据说明

当前 Mock 数据位于 `src/api/mock/animeData.ts`，包含 10 部番剧数据：

| ID | 标题 | 年份 | 状态 |
|----|------|------|------|
| 1 | 进击的巨人 | 2013 | 已完结 |
| 2 | 鬼灭之刃 | 2019 | 已完结 |
| 3 | 咒术回战 | 2020 | 已完结 |
| 4 | 你的名字 | 2016 | 已完结 |
| 5 | 天气之子 | 2019 | 已完结 |
| 6 | 刀剑神域 | 2012 | 已完结 |
| 7 | 关于我转生变成史莱姆这档事 | 2018 | 已完结 |
| 8 | 间谍过家家 | 2022 | 连载中 |
| 9 | 排球少年 | 2014 | 已完结 |
| 10 | 孤独摇滚 | 2022 | 已完结 |

### 交流空间 Mock 数据

交流空间 Mock 数据位于 `src/api/mock/communityData.ts`，包含 8 条帖子数据：

| ID | 标题 | 分类 | 作者 |
|----|------|------|------|
| 1 | 【同人绘画】鬼灭之刃 - 祢豆子出水图 | 同人绘画 | 画师小狼 |
| 2 | 关于《进击的巨人》结局的一些思考 | 看番交流 | 番剧评论家 |
| 3 | 【同人绘画】咒术回战 - 五条悟同人立绘 | 同人绘画 | 画师小狼 |
| 4 | 《你的名字》三刷后的感悟 | 看番交流 | 追番达人 |
| 5 | 【同人绘画】孤独摇滚 - 波奇酱拟人化 | 同人绘画 | 创作魂 |
| 6 | 排球少年中最打动你的角色是谁？ | 看番交流 | 追番达人 |
| 7 | 【同人绘画】间谍过家家 - 阿尼亚表情包 | 同人绘画 | 创作魂 |
| 8 | 刀剑神域观后感 - 从SAO到UW，你最喜欢哪个篇章？ | 看番交流 | 番剧评论家 |

---

## 注意事项

1. **Node 版本**：项目要求 Node >= 18.0.0
2. **Mock 登录**：首页点击登录按钮会触发 `mockLogin()`，用于开发测试
3. **路由参数**：详情页和分类页通过 `props: true` 将路由参数转为组件 props
4. **TypeScript**：严格模式开启，避免使用 `any` 类型
5. **图片资源**：Mock 数据使用 Unsplash 图片 URL，需替换为真实图片 CDN

---

## 待完善功能

- [ ] 视频播放页面
- [ ] 评论功能（增删改查）
- [ ] 用户注册/登录
- [ ] 观看历史记录
- [ ] 搜索历史
- [ ] 番剧收藏夹管理
- [ ] 通知系统
- [ ] 深色/浅色主题切换
- [ ] 响应式移动端适配
- [ ] 单元测试 / E2E 测试
