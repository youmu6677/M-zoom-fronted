import type { Post, PostComment, PostAuthor } from '@/types/community'

const mockAuthors: PostAuthor[] = [
  {
    id: 1,
    username: 'art_master',
    nickname: '画师小狼',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    role: 'vip'
  },
  {
    id: 2,
    username: 'anime_fan',
    nickname: '追番达人',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    role: 'user'
  },
  {
    id: 3,
    username: 'critic_pro',
    nickname: '番剧评论家',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    role: 'vip'
  },
  {
    id: 4,
    username: 'creative_soul',
    nickname: '创作魂',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop',
    role: 'user'
  },
  {
    id: 5,
    username: 'otaku_king',
    nickname: '肥宅国王',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    role: 'admin'
  }
]

export const mockPosts: Post[] = [
  {
    id: 1,
    title: '【同人绘画】鬼灭之刃 - 祢豆子出水图',
    content: '画了三天的祢豆子！第一次画这种和风题材，感觉颜色搭配上还需要多多练习。大家觉得这个配色怎么样？\n\n使用的工具是 Procreate，参考了动画中的经典场景。头发渐变花了最多时间，希望能够表现出祢豆子独特的发色质感。',
    author: mockAuthors[0],
    category: 'fanart',
    tags: ['同人绘画', '鬼灭之刃', '祢豆子'],
    images: [
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800',
      'https://images.unsplash.com/photo-1607604276583-b39e66f044ab?w=800'
    ],
    relatedAnimeId: 2,
    relatedAnime: { id: 2, title: '鬼灭之刃' },
    likes: 1247,
    views: 8965,
    comments: 89,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-03-15T10:30:00Z',
    updatedAt: '2024-03-15T10:30:00Z'
  },
  {
    id: 2,
    title: '关于《进击的巨人》结局的一些思考',
    content: '看完最终季之后，内心久久不能平静。想和大家聊聊我对结局的理解。\n\n艾伦的选择真的正确吗？144代王的记忆、三笠的结局、阿尔敏的"救世"...这些都让我思考了很久。\n\n我个人觉得谏山创想表达的是：没有人能真正获得自由，但我们依然可以选择活下去。',
    author: mockAuthors[2],
    category: 'discussion',
    tags: ['看番交流', '进击的巨人', '结局讨论'],
    relatedAnimeId: 1,
    relatedAnime: { id: 1, title: '进击的巨人' },
    likes: 892,
    views: 12453,
    comments: 156,
    isLiked: true,
    isCollected: false,
    createdAt: '2024-03-14T18:20:00Z',
    updatedAt: '2024-03-14T18:20:00Z'
  },
  {
    id: 3,
    title: '【同人绘画】咒术回战 - 五条悟同人立绘',
    content: '五条老师太帅了！忍不住画了一张。\n\n蓝色眼睛的渐变效果真的很难表现，试了好几种方法才达到现在的效果。悟的头发也是挑战，蓬松感和光泽度要同时兼顾。\n\n下一步想挑战一下打戏场景的构图...',
    author: mockAuthors[0],
    category: 'fanart',
    tags: ['同人绘画', '咒术回战', '五条悟'],
    images: [
      'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=800'
    ],
    relatedAnimeId: 3,
    relatedAnime: { id: 3, title: '咒术回战' },
    likes: 2156,
    views: 18234,
    comments: 203,
    isLiked: false,
    isCollected: true,
    createdAt: '2024-03-13T14:45:00Z',
    updatedAt: '2024-03-13T14:45:00Z'
  },
  {
    id: 4,
    title: '《你的名字》三刷后的感悟',
    content: '第三次看《你的名字》，这次终于注意到了一些之前没发现的细节。\n\n比如三叶外婆说的"结"的概念，其实从头到尾贯穿整个故事。身体互换本身就是一种"结"，而最后两人在阶梯上的相遇，也是命运之结的延续。\n\n新海诚真的很擅长用这些细节来构建完整的世界观。',
    author: mockAuthors[1],
    category: 'discussion',
    tags: ['看番交流', '你的名字', '电影分析'],
    relatedAnimeId: 4,
    relatedAnime: { id: 4, title: '你的名字' },
    likes: 567,
    views: 7234,
    comments: 45,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-03-12T20:10:00Z',
    updatedAt: '2024-03-12T20:10:00Z'
  },
  {
    id: 5,
    title: '【同人绘画】孤独摇滚 - 波奇酱拟人化',
    content: '画了一个穿着波奇同款卫衣的女孩！\n\n孤独摇滚真的太对我胃口了，波奇酱的性格刻画太真实了。社恐人的共鸣感直接拉满。\n\n背景用了音乐相关的元素，希望表现出那种"在音乐中找到自我"的感觉。',
    author: mockAuthors[3],
    category: 'fanart',
    tags: ['同人绘画', '孤独摇滚', '波奇酱'],
    images: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800'
    ],
    relatedAnimeId: 10,
    relatedAnime: { id: 10, title: '孤独摇滚' },
    likes: 1893,
    views: 15678,
    comments: 127,
    isLiked: true,
    isCollected: true,
    createdAt: '2024-03-11T09:30:00Z',
    updatedAt: '2024-03-11T09:30:00Z'
  },
  {
    id: 6,
    title: '排球少年中最打动你的角色是谁？',
    content: '最近在重温排球少年，想和大家讨论一下。\n\n日向的活力、影山的冷静、研磨的智慧...每个人物都有独特的魅力。\n\n我最喜欢的是月岛，冷静的外表下藏着一颗不服输的心。山口&月岛这对组合的互动也超级有趣！\n\n大家呢？',
    author: mockAuthors[1],
    category: 'discussion',
    tags: ['看番交流', '排球少年', '角色讨论'],
    relatedAnimeId: 9,
    relatedAnime: { id: 9, title: '排球少年' },
    likes: 445,
    views: 5890,
    comments: 78,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-03-10T16:50:00Z',
    updatedAt: '2024-03-10T16:50:00Z'
  },
  {
    id: 7,
    title: '【同人绘画】间谍过家家 - 阿尼亚表情包',
    content: '画了一套阿尼亚的表情包！太可爱了忍不住想画！\n\n读心超能力狗狗也画进去了~希望约尔妈妈下次也能出表情包！',
    author: mockAuthors[3],
    category: 'fanart',
    tags: ['同人绘画', '间谍过家家', '表情包'],
    images: [
      'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800',
      'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800'
    ],
    relatedAnimeId: 8,
    relatedAnime: { id: 8, title: '间谍过家家' },
    likes: 3201,
    views: 24567,
    comments: 189,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-03-09T11:20:00Z',
    updatedAt: '2024-03-09T11:20:00Z'
  },
  {
    id: 8,
    title: '刀剑神域观后感 - 从SAO到UW，你最喜欢哪个篇章？',
    content: '重看了一遍SAO到UW的所有篇章，想聊聊自己的感受。\n\nSAO：经典中的经典，桐人的成长和亚丝娜的感情线太打动人了。\n\nALO：花嫁篇争议很大，但尤吉欧的出现为UW埋下了伏笔。\n\nUW：最震撼的一季！尤吉欧和桐人的友情太刀了，最后的结局也是意难平。\n\nALO GGO：你喜欢死枪篇吗？我个人其实挺喜欢诗楠的。',
    author: mockAuthors[2],
    category: 'discussion',
    tags: ['看番交流', '刀剑神域', '系列讨论'],
    relatedAnimeId: 6,
    relatedAnime: { id: 6, title: '刀剑神域' },
    likes: 723,
    views: 9876,
    comments: 134,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-03-08T15:40:00Z',
    updatedAt: '2024-03-08T15:40:00Z'
  }
]

export const mockComments: PostComment[] = [
  {
    id: 1,
    postId: 1,
    author: mockAuthors[1],
    content: '太厉害了！渐变效果处理得很好，期待更多作品！',
    likes: 45,
    isLiked: false,
    createdAt: '2024-03-15T11:00:00Z'
  },
  {
    id: 2,
    postId: 1,
    author: mockAuthors[2],
    content: '配色的选择很符合角色的气质，头发的高光效果是怎么做的？',
    likes: 23,
    isLiked: false,
    createdAt: '2024-03-15T12:30:00Z'
  },
  {
    id: 3,
    postId: 1,
    author: mockAuthors[3],
    content: '大佬！我也想学画同人，请问有什么入门建议吗？',
    likes: 12,
    isLiked: false,
    createdAt: '2024-03-15T14:00:00Z'
  },
  // 帖子2的评论
  {
    id: 4,
    postId: 2,
    author: mockAuthors[0],
    content: '写得真好！艾伦的选择确实争议很大，但我觉得谏山创想表达的正是这种灰色地带的思考',
    likes: 89,
    isLiked: false,
    createdAt: '2024-03-14T19:00:00Z'
  },
  {
    id: 5,
    postId: 2,
    author: mockAuthors[3],
    content: '三笠的结局让我意难平，她明明可以有更好的人生...',
    likes: 67,
    isLiked: false,
    createdAt: '2024-03-14T20:30:00Z'
  },
  {
    id: 6,
    postId: 2,
    author: mockAuthors[4],
    content: '阿尔敏那段"谢谢你为我杀了我"我当时就看哭了',
    likes: 45,
    isLiked: false,
    createdAt: '2024-03-14T22:00:00Z'
  },
  // 帖子3的评论
  {
    id: 7,
    postId: 3,
    author: mockAuthors[1],
    content: '老师太帅了！这个蓝色眼睛的处理方式很独特',
    likes: 156,
    isLiked: false,
    createdAt: '2024-03-13T15:00:00Z'
  },
  {
    id: 8,
    postId: 3,
    author: mockAuthors[2],
    content: '五条老师的无敌设定虽然被吐槽很多，但每次出场都超燃！',
    likes: 98,
    isLiked: false,
    createdAt: '2024-03-13T16:30:00Z'
  },
  {
    id: 9,
    postId: 3,
    author: mockAuthors[4],
    content: '想请教一下，这个头发的蓬松感是怎么画出来的？',
    likes: 34,
    isLiked: false,
    createdAt: '2024-03-13T18:00:00Z'
  },
  // 帖子4的评论
  {
    id: 10,
    postId: 4,
    author: mockAuthors[2],
    content: '"结"这个概念贯穿全片真的是神来之笔！新海诚的细节控实锤了',
    likes: 78,
    isLiked: false,
    createdAt: '2024-03-12T21:00:00Z'
  },
  {
    id: 11,
    postId: 4,
    author: mockAuthors[3],
    content: '三刷才发现了好多伏笔！比如三叶外婆说的那些话都是伏笔',
    likes: 56,
    isLiked: false,
    createdAt: '2024-03-12T22:30:00Z'
  },
  // 帖子5的评论
  {
    id: 12,
    postId: 5,
    author: mockAuthors[1],
    content: '波奇酱太可爱了！社恐人的共鸣感满满',
    likes: 234,
    isLiked: false,
    createdAt: '2024-03-11T10:00:00Z'
  },
  {
    id: 13,
    postId: 5,
    author: mockAuthors[2],
    content: '孤独摇滚是我看过最真实的青春番，没有之一',
    likes: 189,
    isLiked: false,
    createdAt: '2024-03-11T11:30:00Z'
  },
  {
    id: 14,
    postId: 5,
    author: mockAuthors[4],
    content: 'BGM太好听了，每次看都想学吉他',
    likes: 67,
    isLiked: false,
    createdAt: '2024-03-11T13:00:00Z'
  },
  // 帖子6的评论
  {
    id: 15,
    postId: 6,
    author: mockAuthors[0],
    content: '日向的活力真的很有感染力，每次看他打球都很热血',
    likes: 123,
    isLiked: false,
    createdAt: '2024-03-10T17:30:00Z'
  },
  {
    id: 16,
    postId: 6,
    author: mockAuthors[2],
    content: '研磨真的很酷！用智慧打球的设定很特别',
    likes: 98,
    isLiked: false,
    createdAt: '2024-03-10T18:45:00Z'
  },
  {
    id: 17,
    postId: 6,
    author: mockAuthors[3],
    content: '影山和日向的双子星组合太绝了！',
    likes: 76,
    isLiked: false,
    createdAt: '2024-03-10T20:00:00Z'
  },
  // 帖子7的评论
  {
    id: 18,
    postId: 7,
    author: mockAuthors[1],
    content: '阿尼亚的表情包太可爱了！全套都要！',
    likes: 456,
    isLiked: false,
    createdAt: '2024-03-09T12:00:00Z'
  },
  {
    id: 19,
    postId: 7,
    author: mockAuthors[2],
    content: '约尔妈妈也好美，想看约尔的表情包！',
    likes: 321,
    isLiked: false,
    createdAt: '2024-03-09T13:30:00Z'
  },
  {
    id: 20,
    postId: 7,
    author: mockAuthors[4],
    content: '彭德太搞笑了，每次出场都想笑',
    likes: 234,
    isLiked: false,
    createdAt: '2024-03-09T15:00:00Z'
  },
  // 帖子8的评论
  {
    id: 21,
    postId: 8,
    author: mockAuthors[0],
    content: 'SAO永远的神！第一季的剧情太紧凑了，根本停不下来',
    likes: 234,
    isLiked: false,
    createdAt: '2024-03-08T16:30:00Z'
  },
  {
    id: 22,
    postId: 8,
    author: mockAuthors[3],
    content: 'UW篇的格局真的太大了，尤吉欧下线那段哭死我了',
    likes: 189,
    isLiked: false,
    createdAt: '2024-03-08T18:00:00Z'
  },
  {
    id: 23,
    postId: 8,
    author: mockAuthors[4],
    content: '亚丝娜在ALO的戏份太少了，花嫁篇的剧情有点迷',
    likes: 145,
    isLiked: false,
    createdAt: '2024-03-08T19:30:00Z'
  }
]
