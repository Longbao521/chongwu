// pet-tarot.js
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

Page({
  data: {
    step: 'cast',
    tarotCards: [],
    selectedCard: null,
    interpretation: '',
    resultImage: ''
  },

  onLoad() {
    this.initCards()
  },

  initCards() {
    const cards = Array.from({ length: 9 }, (_, i) => ({
      index: i,
      flipped: false,
      emoji: '',
      name: ''
    }))
    this.setData({ tarotCards: cards, selectedCard: null })
  },

  onSelectCard(e) {
    const { index } = e.currentTarget.dataset
    const { tarotCards } = this.data

    if (tarotCards[index].flipped) return

    // 翻开选中的卡
    const newCards = [...tarotCards]
    const randomIndex = Math.floor(Math.random() * tarotDeck.length)
    const card = tarotDeck[randomIndex]

    newCards[index] = {
      ...newCards[index],
      flipped: true,
      emoji: card.emoji,
      name: card.name,
      id: card.id
    }

    this.setData({
      tarotCards: newCards,
      selectedCard: card
    })
  },

  onCastTarot() {
    const { selectedCard } = this.data
    if (!selectedCard) {
      wx.showToast({ title: '请先选择一张卡', icon: 'none' })
      return
    }

    // TODO: 调用后端 API 获取 AI 塔罗解读和卡片图
    wx.showToast({ title: '解读中...', icon: 'loading' })

    setTimeout(() => {
      this.setData({
        step: 'result',
        interpretation: `${selectedCard.name}今日运势：主人与宠物的互动将更加默契。${selectedCard.desc}。建议：多给宠物一些自由空间，同时保持日常的亲密互动。抽到这张卡说明你的毛孩子正处于一个能量充沛的阶段，适合尝试新的游戏或训练。`
      })
    }, 2000)
  },

  onRetry() {
    this.setData({ step: 'cast' })
    this.initCards()
  }
})