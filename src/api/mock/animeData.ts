import type { Anime, AnimeEpisode, Category, Ranking } from '@/types'

// Realistic anime mock data
export const mockAnimes: Anime[] = [
  {
    id: 1,
    title: '进击的巨人',
    titleJp: '進撃の巨人',
    cover: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&h=600&fit=crop',
    description: '在遥远的过去，人类曾一度因被巨人捕食而崩溃。幸存下来的人们建造了三重巨大的城墙来防御巨人的入侵。外传的故事以一个有\'，超大型巨人\'突然出现开始……',
    tags: ['热血', '悬疑', '战斗', '黑暗奇幻'],
    rating: 9.2,
    viewCount: 1854230,
    publishYear: 2013,
    status: 'finished',
    episodes: 87,
    duration: 24,
    studios: ['MAPPA', 'WIT Studio'],
    directors: ['荒川弘'],
    categories: ['动作', '剧情', '惊悚'],
    characters: [
      {
        id: 1,
        name: '艾伦·耶格尔',
        nameJp: 'エレン・イェーガー',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 1, name: '梶裕贵', language: '日语', avatar: '' },
          { id: 2, name: '江门', language: '中文', avatar: '' }
        ]
      },
      {
        id: 2,
        name: '三笠·阿克曼',
        nameJp: 'ミカサ·阿ッカーマン',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 3, name: '石川由依', language: '日语', avatar: '' }
        ]
      },
      {
        id: 3,
        name: '阿尔敏·亚鲁雷特',
        nameJp: 'アルミン·アルレルト',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 4, name: '井上麻里奈', language: '日语', avatar: '' }
        ]
      }
    ],
    relatedAnimes: [2, 3],
    comments: [
      {
        id: 1,
        userId: 101,
        userName: '动漫迷小明',
        userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
        content: '神作！每一集都让人热血沸腾，剧情反转太精彩了！',
        rating: 10,
        likes: 234,
        createdAt: '2024-03-15T10:30:00Z'
      }
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-03-15T10:30:00Z'
  },
  {
    id: 2,
    title: '鬼灭之刃',
    titleJp: '鬼滅の刃',
    cover: 'https://images.unsplash.com/photo-1611457194403-d3f8c957b272?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&h=600&fit=crop',
    description: '卖炭少年炭治郎，他的家人被鬼杀害，唯一生还的妹妹祢豆子也变成了鬼。炭治郎为了寻找解救妹妹的方法，踏上了猎鬼之旅。',
    tags: ['热血', '战斗', '和风', '奇幻'],
    rating: 9.0,
    viewCount: 2156780,
    publishYear: 2019,
    status: 'finished',
    episodes: 44,
    duration: 24,
    studios: ['ufotable'],
    directors: ['外崎春雄'],
    categories: ['动作', '冒险', '奇幻'],
    characters: [
      {
        id: 4,
        name: '灶门炭治郎',
        nameJp: '竈門炭治郎',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 5, name: '花江夏树', language: '日语', avatar: '' }
        ]
      },
      {
        id: 5,
        name: '灶门祢豆子',
        nameJp: '竈門禰豆子',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 6, name: '鬼头明里', language: '日语', avatar: '' }
        ]
      }
    ],
    relatedAnimes: [1, 3],
    comments: [
      {
        id: 2,
        userId: 102,
        userName: '鬼灭粉丝',
        userAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100&h=100&fit=crop',
        content: '游郭篇的打斗场面太震撼了，配乐也很燃！',
        rating: 9,
        likes: 189,
        createdAt: '2024-03-10T15:20:00Z'
      }
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-03-10T15:20:00Z'
  },
  {
    id: 3,
    title: '咒术回战',
    titleJp: '呪術廻戦',
    cover: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&h=600&fit=crop',
    description: '虎杖悠仁为了解救被诅咒缠身的同伴，吞下了诅咒之王的手指，与特级咒物合为一体。他进入了咒术学院，开始了对抗诅咒的旅程。',
    tags: ['热血', '战斗', '超自然', '校园'],
    rating: 8.8,
    viewCount: 1923450,
    publishYear: 2020,
    status: 'finished',
    episodes: 47,
    duration: 24,
    studios: ['MAPPA'],
    directors: ['朴性厚'],
    categories: ['动作', '奇幻', '校园'],
    characters: [
      {
        id: 6,
        name: '虎杖悠仁',
        nameJp: '虎杖悠仁',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 7, name: '榎木淳弥', language: '日语', avatar: '' }
        ]
      }
    ],
    relatedAnimes: [1, 2],
    comments: [
      {
        id: 3,
        userId: 103,
        userName: '五条悟迷',
        userAvatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop',
        content: '最喜欢的咒术角色就是五条老师了！',
        rating: 9,
        likes: 156,
        createdAt: '2024-03-08T20:00:00Z'
      }
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-03-08T20:00:00Z'
  },
  {
    id: 4,
    title: '你的名字',
    titleJp: '君の名は。',
    cover: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1920&h=600&fit=crop',
    description: '住在乡下的女高中生宫水三叶和住在东京的男高中生立花泷，在梦中互换了身体。他们开始通过这种方式交流，渐渐产生了情愫。',
    tags: ['爱情', '奇幻', '治愈', '青春'],
    rating: 9.4,
    viewCount: 2567890,
    publishYear: 2016,
    status: 'finished',
    episodes: 1,
    duration: 106,
    studios: ['新海诚工作室'],
    directors: ['新海诚'],
    categories: ['爱情', '奇幻', '剧情'],
    characters: [
      {
        id: 7,
        name: '宫水三叶',
        nameJp: '宫水三葉',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 8, name: '上白石萌音', language: '日语', avatar: '' }
        ]
      },
      {
        id: 8,
        name: '立花泷',
        nameJp: '立花瀧',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 9, name: '神木隆之介', language: '日语', avatar: '' }
        ]
      }
    ],
    relatedAnimes: [5],
    comments: [
      {
        id: 4,
        userId: 104,
        userName: '新海诚粉',
        userAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
        content: '新海诚的巅峰之作，画面美到窒息！',
        rating: 10,
        likes: 456,
        createdAt: '2024-02-28T18:45:00Z'
      }
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-02-28T18:45:00Z'
  },
  {
    id: 5,
    title: '天气之子',
    titleJp: '天気の子',
    cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1501691223387-dd0500403074?w=1920&h=600&fit=crop',
    description: '为了拯救母亲离开家乡来到东京的少年帆高，遇到了能够控制天气的少女阳菜。他们在城市中展开了一场冒险。',
    tags: ['爱情', '奇幻', '青春', '治愈'],
    rating: 8.7,
    viewCount: 1456780,
    publishYear: 2019,
    status: 'finished',
    episodes: 1,
    duration: 112,
    studios: ['新海诚工作室'],
    directors: ['新海诚'],
    categories: ['爱情', '奇幻', '剧情'],
    characters: [
      {
        id: 9,
        name: '森岛帆高',
        nameJp: '森嶋帆高',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 10, name: '醍醐虎汰朗', language: '日语', avatar: '' }
        ]
      }
    ],
    relatedAnimes: [4],
    comments: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-02-20T12:00:00Z'
  },
  {
    id: 6,
    title: '刀剑神域',
    titleJp: 'Sword Art Online',
    cover: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&h=600&fit=crop',
    description: '2022年，虚拟现实技术已经得到飞跃性发展。玩家茅场晶彦开发的VRMMORPG《刀剑神域》正式运营。然而游戏正式开放后，玩家无法主动登出，违者将面临死亡。',
    tags: ['冒险', '战斗', '科幻', '游戏'],
    rating: 8.9,
    viewCount: 2345670,
    publishYear: 2012,
    status: 'finished',
    episodes: 96,
    duration: 24,
    studios: ['A-1 Pictures'],
    directors: ['伊藤智彦'],
    categories: ['动作', '冒险', '科幻'],
    characters: [
      {
        id: 10,
        name: '桐谷和人',
        nameJp: '桐ヶ谷和人',
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 11, name: '松冈祯丞', language: '日语', avatar: '' }
        ]
      }
    ],
    relatedAnimes: [7],
    comments: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-02-15T09:00:00Z'
  },
  {
    id: 7,
    title: '关于我转生变成史莱姆这档事',
    titleJp: '転生したらスライムだった件',
    cover: 'https://images.unsplash.com/photo-1612294037637-ec328d0e075e?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=1920&h=600&fit=crop',
    description: '上班族三上悟被杀人狂刺杀后，转生成为了史莱姆。在这个剑与魔法的异世界，他以史莱姆的身份开始了新的冒险。',
    tags: ['冒险', '奇幻', '转生', '异世界'],
    rating: 8.6,
    viewCount: 1876540,
    publishYear: 2018,
    status: 'finished',
    episodes: 48,
    duration: 24,
    studios: ['8bit'],
    directors: ['菊地康仁'],
    categories: ['冒险', '奇幻', '喜剧'],
    characters: [
      {
        id: 11,
        name: '利姆露',
        nameJp: 'リムル',
        avatar: 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 12, name: '冈咲美保', language: '日语', avatar: '' }
        ]
      }
    ],
    relatedAnimes: [6],
    comments: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-02-10T16:30:00Z'
  },
  {
    id: 8,
    title: '间谍过家家',
    titleJp: 'SPY×FAMILY',
    cover: 'https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1522069213448-443a614da9b6?w=1920&h=600&fit=crop',
    description: '为了完成任务，间谍\"黄昏\"不得不组建一个临时家庭。然而他的养女是个会读心术的超能力者，妻子是个杀手。一部家庭喜剧就此展开。',
    tags: ['喜剧', '家庭', '动作', '治愈'],
    rating: 9.1,
    viewCount: 2678900,
    publishYear: 2022,
    status: 'airing',
    episodes: 37,
    duration: 24,
    studios: ['WIT Studio', 'CloverWorks'],
    directors: ['古桥一浩'],
    categories: ['喜剧', '动作', '家庭'],
    characters: [
      {
        id: 12,
        name: '劳埃德·福杰',
        nameJp: 'ロイド·フォージャー',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 13, name: '江口拓也', language: '日语', avatar: '' }
        ]
      },
      {
        id: 13,
        name: '阿尼亚·福杰',
        nameJp: 'アーニャ·フォージャー',
        avatar: 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 14, name: '种崎敦美', language: '日语', avatar: '' }
        ]
      }
    ],
    relatedAnimes: [],
    comments: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-03-15T20:00:00Z'
  },
  {
    id: 9,
    title: '排球少年',
    titleJp: 'ハイキュー!!',
    cover: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=1920&h=600&fit=crop',
    description: '身材矮小的日向翔阳在看到乌野高中排球队的小巨人后，开始学习排球并加入了乌野高中排球队，向着全国大赛的目标前进。',
    tags: ['运动', '热血', '成长', '校园'],
    rating: 9.3,
    viewCount: 1567890,
    publishYear: 2014,
    status: 'finished',
    episodes: 75,
    duration: 24,
    studios: ['Production I.G'],
    directors: ['满仲劝'],
    categories: ['运动', '剧情', '校园'],
    characters: [
      {
        id: 14,
        name: '日向翔阳',
        nameJp: '日向翔陽',
        avatar: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 15, name: '村濑步', language: '日语', avatar: '' }
        ]
      }
    ],
    relatedAnimes: [],
    comments: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-02-05T11:00:00Z'
  },
  {
    id: 10,
    title: '孤独摇滚',
    titleJp: 'ぼっち・ざ・ろっく！',
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=1920&h=600&fit=crop',
    description: '不擅长与人交往的后藤独在朋友的邀请下加入了乐队，开始了她的音乐之旅。一个关于音乐和友情的青春故事。',
    tags: ['音乐', '喜剧', '青春', '校园'],
    rating: 8.9,
    viewCount: 1234560,
    publishYear: 2022,
    status: 'finished',
    episodes: 12,
    duration: 24,
    studios: ['CloverWorks'],
    directors: ['斋藤圭一郎'],
    categories: ['音乐', '喜剧', '剧情'],
    characters: [
      {
        id: 15,
        name: '后藤独',
        nameJp: ' 後藤ひとり',
        avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop',
        role: 'main',
        voiceActors: [
          { id: 16, name: '青山吉能', language: '日语', avatar: '' }
        ]
      }
    ],
    relatedAnimes: [],
    comments: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-20T14:00:00Z'
  }
]

export const mockCategories: Category[] = [
  { id: 1, name: '热血', nameEn: 'Action', icon: '🔥', count: 256 },
  { id: 2, name: '恋爱', nameEn: 'Romance', icon: '💕', count: 189 },
  { id: 3, name: '喜剧', nameEn: 'Comedy', icon: '😂', count: 234 },
  { id: 4, name: '奇幻', nameEn: 'Fantasy', icon: '✨', count: 312 },
  { id: 5, name: '科幻', nameEn: 'Sci-Fi', icon: '🚀', count: 167 },
  { id: 6, name: '悬疑', nameEn: 'Mystery', icon: '🔍', count: 145 },
  { id: 7, name: '恐怖', nameEn: 'Horror', icon: '👻', count: 98 },
  { id: 8, name: '运动', nameEn: 'Sports', icon: '⚽', count: 123 },
  { id: 9, name: '音乐', nameEn: 'Music', icon: '🎵', count: 87 },
  { id: 10, name: '冒险', nameEn: 'Adventure', icon: '🌍', count: 278 }
]

export const mockEpisodes: AnimeEpisode[] = [
  { id: 1, animeId: 1, episodeNumber: 1, title: '致两千年后的你', cover: '', duration: 24, views: 125000, releaseDate: '2013-04-07' },
  { id: 2, animeId: 1, episodeNumber: 2, title: '那一天', cover: '', duration: 24, views: 98000, releaseDate: '2013-04-14' },
  { id: 3, animeId: 1, episodeNumber: 3, title: '清澈眼眸', cover: '', duration: 24, views: 89000, releaseDate: '2013-04-21' }
]

export const mockRankings: Ranking[] = [
  { id: 1, animeId: 8, rank: 1, type: 'daily', period: '2024-03-15' },
  { id: 2, animeId: 2, rank: 2, type: 'daily', period: '2024-03-15' },
  { id: 3, animeId: 3, rank: 3, type: 'daily', period: '2024-03-15' },
  { id: 4, animeId: 1, rank: 4, type: 'daily', period: '2024-03-15' },
  { id: 5, animeId: 9, rank: 5, type: 'daily', period: '2024-03-15' }
]

export const mockTags = [
  '热血', '战斗', '奇幻', '冒险', '恋爱', '喜剧', '校园', '悬疑',
  '恐怖', '科幻', '运动', '音乐', '治愈', '黑暗', '百合', '机战',
  '神魔', '推理', '社会', '历史', '战争', '格斗', '竞技', '青春'
]
