export const NAV_ITEMS = [
  { id: 'portfolio', label: '作品集' },
  { id: 'about', label: '关于玛露希尔' },
  { id: 'timeline', label: '关键经历' },
  { id: 'relationships', label: '角色关系' },
  { id: 'contact', label: '社群' },
]

export const PORTFOLIO_CATEGORIES = [
  { id: 'character', label: '角色立绘' },
  { id: 'proportion', label: '正比' },
  { id: 'chibi', label: '日常Q版' },
  { id: 'group', label: '合照' },
]

const img = (name) => `${import.meta.env.BASE_URL}images/${name}`
const relImg = (name) => `${import.meta.env.BASE_URL}images/relations/${name}`

export const TIMELINE_EVENTS = [
  { year: '464年（0岁）', event: '玛露西尔出生' },
  { year: '499年（35岁）', event: '失去父亲，以研究学者身份进入魔法学校' },
  { year: '501年（37岁）', event: '与法琳相识' },
  { year: '507年（43岁）', event: '开始编织法杖「安布罗希亚」' },
  { year: '512年（48岁）', event: '来到岛上与法琳再会，加入莱欧斯小队' },
  { year: '514年（50岁）', event: '故事开始，跟随莱欧斯进入迷宫救人' },
  { year: '514年3月24日', event: '杀死炎龙，使用黑魔法复活法琳' },
  { year: '514年4月', event: '经历被石化、被梦魔影响、成为迷宫之主等一系列事件' },
  { year: '514年4月后', event: '迷宫崩塌，留在黄金国继续研究魔法' },
]

export const MARCILLE = {
  name: '玛露西尔',
  image: img('maru-35.jpg'),
}

export const RELATIONSHIPS = [
  {
    id: 'falin',
    name: '法琳',
    image: relImg('falin.jpg'),
    description: '挚友，魔法学校同窗。为救法琳不惜一切代价',
  },
  {
    id: 'laios',
    name: '莱欧斯',
    image: relImg('laios.jpg'),
    description: '通过法琳结识，经常说教但非常信任他作为队长的能力',
  },
  {
    id: 'chilchuck',
    name: '齐尔查克',
    image: relImg('chilchuck.jpg'),
    description: '经常互相小吵小闹的损友关系',
  },
  {
    id: 'senshi',
    name: '森西',
    image: relImg('senshi.jpg'),
    description: '迷宫料理的师父，教她如何把魔物变成美味',
  },
]

export const PORTFOLIO_ITEMS = [
  // 日常Q版
  { id: 1, category: 'chibi', title: '背包出发', image: img('maru-01.png') },
  { id: 2, category: 'chibi', title: '迷宫漫步', image: img('maru-02.png') },
  { id: 5, category: 'chibi', title: '冒险途中', image: img('maru-05.png') },
  { id: 8, category: 'chibi', title: '精灵魔法师', image: img('maru-08.png') },
  { id: 10, category: 'chibi', title: '金发与红缎带', image: img('maru-10.png') },
  { id: 13, category: 'chibi', title: 'Atari 封面', image: img('maru-13.png') },
  { id: 28, category: 'chibi', title: '徽章风格', image: img('maru-28.jpg') },
  { id: 34, category: 'chibi', title: '料理失败现场', image: img('maru-34.jpg') },

  // 角色立绘
  { id: 4, category: 'character', title: '冒险装束', image: img('maru-04.png') },
  { id: 9, category: 'character', title: '金发色研究', image: img('maru-09.png') },
  { id: 16, category: 'character', title: '施法中的玛露', image: img('maru-16.png') },
  { id: 17, category: 'character', title: '手持法杖', image: img('maru-17.png') },
  { id: 18, category: 'character', title: '玛露希尔立绘', image: img('maru-18.png') },
  { id: 19, category: 'character', title: '魔导书与法杖', image: img('maru-19.png') },
  { id: 26, category: 'character', title: '迷宫探险中', image: img('maru-26.jpg') },
  { id: 30, category: 'character', title: '营火旁的玛露', image: img('maru-30.jpg') },
  { id: 31, category: 'character', title: '精灵耳与表情', image: img('maru-31.jpg') },
  { id: 32, category: 'character', title: '精修立绘', image: img('maru-32.jpg') },

  // 正比
  { id: 21, category: 'proportion', title: '玛露希尔', image: img('maru-21.jpg') },
  { id: 29, category: 'proportion', title: '冒险者', image: img('maru-29.jpg') },

  // 合照
  { id: 3, category: 'group', title: '迷宫小队', image: img('maru-03.png') },
  { id: 6, category: 'group', title: '地下城探险', image: img('maru-06.png') },
  { id: 7, category: 'group', title: '森林野餐', image: img('maru-07.png') },
  { id: 11, category: 'group', title: '营火与魔物料理', image: img('maru-11.jpg') },
  { id: 12, category: 'group', title: '冒险者酒馆', image: img('maru-12.jpg') },
  { id: 14, category: 'group', title: '魔像营地的日常', image: img('maru-14.png') },
  { id: 15, category: 'group', title: 'CD 封面', image: img('maru-15.png') },
  { id: 20, category: 'group', title: '迷宫营火夜', image: img('maru-20.jpg') },
  { id: 22, category: 'group', title: '和走路菇玩耍', image: img('maru-22.jpg') },
  { id: 23, category: 'group', title: '魔物料理厨房', image: img('maru-23.jpg') },
  { id: 24, category: 'group', title: '爱丽丝梦游仙境', image: img('maru-24.jpg') },
  { id: 25, category: 'group', title: '地下城烛光', image: img('maru-25.jpg') },
  { id: 33, category: 'group', title: '小队集合', image: img('maru-33.jpg') },
];

export const SOCIAL_LINKS = [
  {
    name: 'weibo',
    label: '微博 · 玛露西尔超话',
    url: 'https://s.weibo.com/weibo?q=%23%E7%8E%9B%E9%9C%B2%E8%A5%BF%E5%B0%94%E8%B6%85%E8%AF%9D%23',
  },
  {
    name: 'xiaohongshu',
    label: '小红书 · #玛露西尔',
    url: 'https://www.xiaohongshu.com/search_result?keyword=%E7%8E%9B%E9%9C%B2%E8%A5%BF%E5%B0%94',
  },
  {
    name: 'douyin',
    label: '抖音 · #玛露西尔',
    url: 'https://www.douyin.com/search/%E7%8E%9B%E9%9C%B2%E8%A5%BF%E5%B0%94',
  },
]

export const HERO_IMAGE = img('maru-07.png')
export const ABOUT_IMAGE = img('maru-16.png')
