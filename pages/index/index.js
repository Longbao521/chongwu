const storage = require('../../utils/storage.js')
const shareCard = require('../../utils/shareCard.js')

// Mock运势数据生成
const MOODS = ['开心', '慵懒', '调皮', '神秘', '高冷', '黏人', '好奇', '傲娇']
const KEYWORDS_POOL = ['桃花运旺', '财运亨通', '事业腾飞', '健康如意', '贵人相助', '心情舒畅', '学习进步', '感情升温']
const LUCKY_ITEMS = ['逗猫棒', '小鱼干', '猫爬架', '毛线球', '猫薄荷', '罐头', '猫抓板', '伊丽莎白圈']
const LUCKY_COLORS = [
  { name: '玫瑰粉', value: '#FF6B9D' },
  { name: '天空蓝', value: '#4ECDC4' },
  { name: '薰衣草紫', value: '#9B59B6' },
  { name: '薄荷绿', value: '#2ECC71' },
  { name: '柠檬黄', value: '#F1C40F' },
  { name: '珊瑚橙', value: '#FF7675' }
]

function generateMockFortune(pet) {
  const petName = (pet && pet.name) || '喵星人'
  const mood = MOODS[Math.floor(Math.random() * MOODS.length)]
  const keywords = []
  const shuffled = [...KEYWORDS_POOL].sort(() => Math.random() - 0.5)
  keywords.push(shuffled[0], shuffled[1], shuffled[2] || shuffled[0])
  const luckyColor = LUCKY_COLORS[Math.floor(Math.random() * LUCKY_COLORS.length)]
  const luckyNumber = Math.floor(Math.random() * 9) + 1
  const luckyItem = LUCKY_ITEMS[Math.floor(Math.random() * LUCKY_ITEMS.length)]
  const star_rating = Math.floor(Math.random() * 3) + 3 // 3-5星

  // 生成详细运势描述（150字）
  const fortuneTemplates = [
    `今日${petName}的整体运势相当不错！喵星指数达到${star_rating}星，展现出${mood}的状态。${keywords.join('、')}将成为今日的幸运关键词。幸运色${luckyColor.name}（${luckyColor.value}）能为你带来好运，建议随身携带或设置为今日主题色。幸运数字${luckyNumber}在今天的各种决策中都能给你启示。别忘了给${petName}准备${luckyItem}，这会让它心情大好，增进你们之间的感情哦！`,
    `${petName}今日呈现出独特的能量场，整体运势平稳上扬。喵星指数${star_rating}星，今日关键词${keywords.join('、')}。${petName}表现出${mood}的一面，与主人的互动将达到最佳状态。幸运色${luckyColor.name}和幸运数字${luckyNumber}的组合，是今日开运的关键。${luckyItem}将是今日的幸运物，建议放置在${petName}经常活动的地方，能带来意想不到的好运哦～`,
    `今日运势星空中，${petName}散发着迷人的光芒！整体运势评价为${star_rating}星，${mood}的它将度过愉快的一天。幸运能量集中在${keywords.join('、')}三个方面。${luckyColor.name}（色值${luckyColor.value}）是今日开运色，幸运数字${luckyItem}则代表着今日的机遇。建议今日多关注${petName}的情绪变化，给予它足够的关爱，幸运女神将会眷顾你们！`
  ]

  const fortune_text = fortuneTemplates[Math.floor(Math.random() * fortuneTemplates.length)]

  return {
    pet_id: pet.id,
    date: storage.formatDate(new Date()),
    mood,
    star_rating,
    keywords,
    lucky_color: luckyColor,
    lucky_number: luckyNumber,
    lucky_item: luckyItem,
    fortune_text,
    refresh_count: 0
  }
}

Page({
  data: {
    petInfo: null,
    fortune: null,
    fortuneLoading: false,
    hasMultiplePets: false,
    cardsAnimated: false,
    currentDate: ''
  },

  onLoad() {
    this.setCurrentDate()
    this.loadData()
  },

  setCurrentDate() {
    const now = new Date()
    const month = now.toLocaleDateString('zh-CN', { month: 'long' })
    const day = now.getDate()
    const weekday = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'][now.getDay()]
    this.setData({ currentDate: `${month}${day}日 · ${weekday}` })
  },

  onShow() {
    this.loadData()
    // 触发卡片动画
    setTimeout(() => {
      this.setData({ cardsAnimated: true })
    }, 100)
  },

  loadData() {
    const app = getApp()
    app.refreshGlobalData()

    const pet = app.getCurrentPet()
    const pets = app.globalData.pets

    if (pet) {
      // 构建petInfo展示信息
      const petInfo = {
        name: pet.name,
        emoji: pet.species === 'cat' ? '🐱' : '🐶',
        species: pet.species,
        speciesText: pet.species === 'cat' ? '🐱 猫咪' : '🐶 狗狗',
        mbti: pet.mbti_type || '',
        avatar: pet.avatar || ''
      }

      // 获取今日运势
      const fortune = storage.getTodayFortune(pet.id)
      this.setData({
        petInfo,
        fortune,
        hasMultiplePets: pets.length > 1,
        currentPetId: pet.id
      })

      // 如果没有运势，生成一个
      if (!fortune) {
        this.generateFortune(pet)
      }
    } else {
      this.setData({
        petInfo: null,
        fortune: null,
        hasMultiplePets: false
      })
    }
  },

  generateFortune(pet, isRefresh = false) {
    this.setData({ fortuneLoading: true })

    // 模拟AI生成延迟
    setTimeout(() => {
      const fortune = generateMockFortune(pet)
      fortune.pet_id = pet.id
      fortune.date = storage.formatDate(new Date())

      if (isRefresh) {
        // 刷新时增加计数
        storage.incrementFortuneRefreshCount(pet.id)
        const currentFortune = storage.getTodayFortune(pet.id)
        if (currentFortune) {
          fortune.refresh_count = currentFortune.refresh_count
        }
      }

      storage.saveFortune(fortune)
      this.setData({
        fortune,
        fortuneLoading: false
      })
    }, 1500)
  },

  onFortuneRefresh() {
    const pet = getApp().getCurrentPet()
    if (!pet) {
      wx.showToast({ title: '请先添加宠物', icon: 'none' })
      return
    }

    // 检查刷新次数
    const refreshCount = storage.getFortuneRefreshCount(pet.id)
    if (refreshCount >= 3) {
      wx.showModal({
        title: '猫主子累了 😴',
        content: '今日运势刷新次数已用完，明天再来吧～',
        showCancel: false
      })
      return
    }

    this.generateFortune(pet, true)
  },

  onPetCardTap() {
    wx.navigateTo({
      url: '/pages/pet-profile/pet-profile'
    })
  },

  onTarotTap() {
    wx.navigateTo({
      url: '/pages/tarot/tarot'
    })
  },

  onDiaryTap() {
    wx.navigateTo({
      url: '/pages/pet-diary/pet-diary'
    })
  },

  onTestTap() {
    wx.navigateTo({
      url: '/pages/pet-mbti/pet-mbti'
    })
  },

  onSettingsTap() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  },

  onShare() {
    const { fortune, petInfo } = this.data
    if (!fortune || !petInfo) {
      wx.showToast({ title: '暂无运势可分享', icon: 'none' })
      return
    }

    const pet = getApp().getCurrentPet()
    wx.showLoading({ title: '生成分享图片...' })

    shareCard.generateFortuneCard(fortune, pet, tempFilePath => {
      wx.hideLoading()
      if (tempFilePath) {
        wx.previewImage({
          urls: [tempFilePath],
          success: () => {
            wx.showModal({
              title: '分享图片',
              content: '图片已生成，长按保存分享',
              showCancel: false
            })
          }
        })
      } else {
        wx.showToast({ title: '生成失败', icon: 'none' })
      }
    })
  },

  onChatTap() {
    wx.navigateTo({
      url: '/pages/chat/chat'
    })
  }
})
