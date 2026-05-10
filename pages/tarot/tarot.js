// tarot.js
const storage = require('../../utils/storage.js')
const shareCard = require('../../utils/shareCard.js')

// 塔罗牌库（12张预置牌）
const tarotDeck = [
  { id: 'curious', name: '好奇喵', emoji: '🔍', desc: '对未知充满探索欲' },
  { id: 'lazy', name: '慵懒喵', emoji: '😴', desc: '享受生活的每分每秒' },
  { id: 'proud', name: '傲娇喵', emoji: '👑', desc: '我是这条街最靓的喵' },
  { id: 'clingy', name: '粘人喵', emoji: '❤️', desc: '你就是我的一切' },
  { id: 'hunter', name: '狩猎喵', emoji: '🎯', desc: '我的眼里只有猎物' },
  { id: 'philosopher', name: '哲思喵', emoji: '🌙', desc: '我思考，故我在' },
  { id: 'loyal', name: '忠诚汪', emoji: '🛡️', desc: '主人是永远的港湾' },
  { id: 'playful', name: '活泼汪', emoji: '⚡', desc: '世界就是一个游乐场' },
  { id: 'devoted', name: '粘人汪', emoji: '💕', desc: '我要一直贴贴' },
  { id: 'guardian', name: '护家汪', emoji: '🏠', desc: '这是我的领地' },
  { id: 'simple', name: '憨厚汪', emoji: '😊', desc: '傻汪自有傻汪福' },
  { id: 'alert', name: '机警汪', emoji: '👀', desc: '一切尽在掌控' }
]

// 占卜主题
const themes = [
  { id: 'love', name: '感情运势', icon: '💕' },
  { id: 'career', name: '事业运势', icon: '💼' },
  { id: 'health', name: '健康运势', icon: '💪' },
  { id: 'fortune', name: '财运', icon: '💰' },
  { id: 'overall', name: '今日总运', icon: '🌟' }
]

const positions = ['过去', '现在', '未来']

// Mock解读文案
const interpretations = {
  curious: '这张牌预示着你的猫咪今天充满好奇心，适合探索新玩具和新环境。猫咪可能对窗外的鸟儿格外关注，建议准备一些互动玩具来满足它的探索欲。',
  lazy: '牌面显示猫咪今天想要放松休息，给它一个安静的小窝吧。今天适合安静地陪伴，不要强迫它互动，让它按照自己的节奏享受生活。',
  proud: '傲娇小猫今天心情复杂，需要更多的独立空间，但内心渴望陪伴。建议给它适度的关注，但不要过度打扰，保持若即若离的距离。',
  clingy: '今天的猫咪超级粘人！它渴望更多的关爱和互动。记得多花时间陪伴它，抚摸和轻声呼唤会让它感到幸福和满足。',
  hunter: '猫咪今天处于狩猎状态，精力充沛！建议用逗猫棒或激光笔引导它消耗精力，这样可以避免它在家里搞破坏。',
  philosopher: '今天的猫咪格外安静，似乎在思考猫生。它可能对某些事情有了新的理解，给它一些独处的时间来沉淀心情。',
  loyal: '这张牌代表忠诚和依赖。狗狗今天非常需要主人的陪伴，建议增加户外散步时间，这会让它感到非常快乐。',
  playful: '活泼的小家伙今天能量满满！建议带它去户外活动或者进行一些训练游戏，这样可以消耗它的精力并增进感情。',
  devoted: '今天的宠物非常粘人，它把你的陪伴当作最好的礼物。记得给它多一些拥抱和抚摸，这会让它感到无比幸福。',
  guardian: '宠物今天警惕性很强，可能对周围的变化比较敏感。给它创造一个安全稳定的环境，避免太大的环境变化。',
  simple: '今天的宠物心态平和，享受简单的快乐。一顿美餐、一个温暖的窝、主人的陪伴——这就是它全部的幸福。',
  alert: '宠物今天状态警觉，对任何风吹草动都很敏感。这说明它很聪明，但也建议检查一下是否有让它不安的因素。'
}

Page({
  data: {
    step: 'theme',
    themes: themes,
    selectedTheme: null,
    cards: [],
    selectedCards: [],
    positions: positions,
    interpretation: '',
    interpreting: false,
    themesAnimated: false,
    cardsAnimated: false,
    resultCardsAnimated: false
  },

  onLoad() {
    setTimeout(() => {
      this.setData({ themesAnimated: true })
    }, 100)
  },

  initCards() {
    const cards = Array.from({ length: 9 }, (_, i) => ({
      index: i,
      flipped: false,
      floating: false,
      selected: false,
      emoji: '',
      name: '',
      id: ''
    }))
    this.setData({ cards, selectedCards: [] })
  },

  onThemeSelect(e) {
    const theme = e.currentTarget.dataset.theme
    this.setData({ selectedTheme: theme })
  },

  onStartDraw() {
    if (!this.data.selectedTheme) {
      wx.showToast({ title: '请先选择占卜主题', icon: 'none' })
      return
    }
    this.setData({ step: 'draw', cardsAnimated: true })
    this.initCards()
  },

  onCardTap(e) {
    const index = e.currentTarget.dataset.index
    const { cards, selectedCards } = this.data

    // 已经有3张牌了，不能再选
    if (selectedCards.length >= 3) return

    // 已经翻过或正在漂浮的不能再选
    if (cards[index].flipped || cards[index].floating) return

    // 随机选一张牌
    const randomIndex = Math.floor(Math.random() * tarotDeck.length)
    const card = tarotDeck[randomIndex]

    // 更新卡牌状态 - 标记为漂浮
    const newCards = [...cards]
    newCards[index] = {
      ...newCards[index],
      floating: true,
      flipped: true,
      emoji: card.emoji,
      name: card.name,
      id: card.id
    }

    this.setData({
      cards: newCards
    })

    // 漂浮动画结束后，将卡牌移到已选列表
    setTimeout(() => {
      const newCards = [...this.data.cards]
      const newSelectedCards = [...this.data.selectedCards, card]

      // 标记卡牌为已选中（隐藏）
      newCards[index] = {
        ...newCards[index],
        floating: false,
        selected: true
      }

      this.setData({
        cards: newCards,
        selectedCards: newSelectedCards
      })

      // 如果选了3张，提示
      if (newSelectedCards.length === 3) {
        wx.vibrateShort({ success: true })
        wx.showToast({ title: '三张牌已选完', icon: 'success' })
      }
    }, 800)
  },

  onReveal() {
    if (this.data.selectedCards.length !== 3) {
      wx.showToast({ title: '请选择三张牌', icon: 'none' })
      return
    }

    this.setData({ step: 'result', interpreting: true, resultCardsAnimated: true })

    setTimeout(() => {
      const { selectedCards, selectedTheme } = this.data
      const themeName = themes.find(t => t.id === selectedTheme)?.name || '综合'
      const cardIds = selectedCards.map(c => c.id)

      const interp1 = interpretations[cardIds[0]] || ''
      const interp2 = interpretations[cardIds[1]] || ''
      const interp3 = interpretations[cardIds[2]] || ''

      const interpretation = `【${themeName}】\n\n过去（${selectedCards[0].emoji}${selectedCards[0].name}）：${interp1}\n\n现在（${selectedCards[1].emoji}${selectedCards[1].name}）：${interp2}\n\n未来（${selectedCards[2].emoji}${selectedCards[2].name}）：${interp3}`

      this.setData({
        interpretation,
        interpreting: false
      })

      const pet = getApp().getCurrentPet()
      if (pet) {
        storage.addTarotReading({
          pet_id: pet.id,
          theme: selectedTheme,
          cards: selectedCards.map((c, i) => ({
            position: positions[i],
            card_id: c.id,
            card_name: c.name,
            emoji: c.emoji
          })),
          ai_interpretation: interpretation
        })
      }
    }, 2000)
  },

  onShare() {
    const { selectedCards, selectedTheme, interpretation } = this.data
    if (!selectedCards.length || !interpretation) {
      wx.showToast({ title: '暂无结果可分享', icon: 'none' })
      return
    }

    const pet = getApp().getCurrentPet()
    const reading = {
      theme: selectedTheme,
      cards: selectedCards.map((c, i) => ({
        position: positions[i],
        card_id: c.id,
        card_name: c.name,
        emoji: c.emoji
      })),
      ai_interpretation: interpretation
    }

    wx.showLoading({ title: '生成分享图片...' })
    shareCard.generateTarotCard(reading, pet, tempFilePath => {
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

  onAgain() {
    this.setData({
      step: 'theme',
      selectedTheme: null,
      interpretation: '',
      selectedCards: [],
      themesAnimated: false,
      cardsAnimated: false,
      resultCardsAnimated: false
    })
    setTimeout(() => {
      this.setData({ themesAnimated: true })
    }, 100)
  }
})