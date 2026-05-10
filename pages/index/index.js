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
  const mood = MOODS[Math.floor(Math.random() * MOODS.length)]
  const keywords = KEYWORDS_POOL.slice(0, 2 + Math.floor(Math.random() * 2))
  const luckyColor = LUCKY_COLORS[Math.floor(Math.random() * LUCKY_COLORS.length)]
  const luckyNumber = Math.floor(Math.random() * 9) + 1
  const luckyItem = LUCKY_ITEMS[Math.floor(Math.random() * LUCKY_ITEMS.length)]

  const fortuneTexts = [
    `今日${pet.name}心情愉悦，与主人的互动将更加默契！`,
    `猫咪今日状态不错，适合增进感情，一起玩耍吧～`,
    `${pet.name}今天活力满满，记得多陪它互动哦！`,
    `今日运势上吉，猫咪和主人都将有美好的体验！`
  ]

  return {
    pet_id: pet.id,
    date: storage.formatDate(new Date()),
    mood,
    star_rating: Math.floor(Math.random() * 3) + 3, // 3-5星
    keywords,
    lucky_color: luckyColor,
    lucky_number: luckyNumber,
    lucky_item: luckyItem,
    fortune_text: fortuneTexts[Math.floor(Math.random() * fortuneTexts.length)],
    refresh_count: 0
  }
}

Page({
  data: {
    petInfo: null,
    fortune: null,
    fortuneLoading: false,
    hasMultiplePets: false,
    cardsAnimated: false
  },

  onLoad() {
    this.loadData()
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
        hasMultiplePets: pets.length > 1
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
      url: '/pages/tests/tests'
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