const storage = require('../../utils/storage.js')
const shareCard = require('../../utils/shareCard.js')

const tarotDeck = [
  { id: 'fool', name: '愚人', emoji: '🌪️', desc: '冒险与自由', keywords: ['新鲜', '撒欢', '不设防'], petHint: '可能突然对一个纸箱或窗外声音上头' },
  { id: 'magician', name: '魔术师', emoji: '♠️', desc: '创造与意志', keywords: ['主动', '聪明', '小把戏'], petHint: '它正在用自己的方式训练你配合它' },
  { id: 'highpriestess', name: '女祭司', emoji: '☾', desc: '直觉与神秘', keywords: ['观察', '安静', '敏感'], petHint: '今天它读懂空气的速度比你想象得快' },
  { id: 'empress', name: '女皇', emoji: '♀', desc: '丰盛与照料', keywords: ['被爱', '舒展', '安全感'], petHint: '适合给它一点柔软的陪伴和稳定的节奏' },
  { id: 'emperor', name: '皇帝', emoji: '♂', desc: '秩序与边界', keywords: ['规则', '领地', '掌控'], petHint: '它可能会重新确认家里哪块地方属于自己' },
  { id: 'hierophant', name: '教皇', emoji: '⛩', desc: '习惯与信任', keywords: ['例行', '熟悉', '安稳'], petHint: '照旧的喂食、梳毛和呼唤会给它安全感' },
  { id: 'lovers', name: '恋人', emoji: '💕', desc: '亲密与选择', keywords: ['贴近', '回应', '关系'], petHint: '今天适合用一个小互动确认你们的默契' },
  { id: 'chariot', name: '战车', emoji: '🎖️', desc: '行动与冲劲', keywords: ['跑动', '追逐', '胜负欲'], petHint: '它需要释放精力，短时高质量游戏会很有效' },
  { id: 'strength', name: '力量', emoji: '🦁', desc: '耐心与温柔', keywords: ['克制', '勇气', '信任'], petHint: '别急着纠正，先让它确认你站在它这边' },
  { id: 'hermit', name: '隐士', emoji: '🔦', desc: '独处与内省', keywords: ['躲藏', '慢热', '休息'], petHint: '它需要一块不被打扰的小角落' },
  { id: 'wheel', name: '命运之轮', emoji: '☸', desc: '转机与循环', keywords: ['变化', '偶遇', '新节奏'], petHint: '一个小变化会让今天的情绪流向变得不同' },
  { id: 'justice', name: '正义', emoji: '⚖️', desc: '平衡与因果', keywords: ['公平', '分寸', '回应'], petHint: '它会记得你有没有认真回应它的请求' },
  { id: 'hangedman', name: '倒吊人', emoji: '⏳', desc: '等待与换位', keywords: ['暂停', '观察', '退一步'], petHint: '先别催它，换个角度看它的行为会更清楚' },
  { id: 'death', name: '死神', emoji: '💀', desc: '结束与新生', keywords: ['告别', '更新', '清理'], petHint: '适合换掉旧玩具、旧垫子或旧的相处惯性' },
  { id: 'temperance', name: '节制', emoji: '🌈', desc: '调和与恢复', keywords: ['平衡', '补水', '慢慢来'], petHint: '饮水、睡眠和轻柔陪伴会让它状态回正' },
  { id: 'devil', name: '恶魔', emoji: '⛓', desc: '诱惑与执念', keywords: ['馋嘴', '占有', '上头'], petHint: '别被它的眼神骗走今天的零食额度' },
  { id: 'tower', name: '高塔', emoji: '⚡', desc: '突变与警醒', keywords: ['打翻', '惊动', '释放'], petHint: '突发小状况不是坏事，它在提醒你调整环境' },
  { id: 'star', name: '星星', emoji: '⭐', desc: '希望与疗愈', keywords: ['松弛', '陪伴', '好转'], petHint: '今天的温柔会被它悄悄记下来' },
  { id: 'moon', name: '月亮', emoji: '🌙', desc: '梦境与不安', keywords: ['敏感', '夜游', '想太多'], petHint: '它可能不是不乖，只是被某种细微变化影响' },
  { id: 'sun', name: '太阳', emoji: '☀️', desc: '快乐与能量', keywords: ['明亮', '亲近', '撒娇'], petHint: '把今天留一点时间给玩耍，会有很直接的回报' },
  { id: 'judgement', name: '审判', emoji: '📯', desc: '回应与觉醒', keywords: ['呼唤', '理解', '重启'], petHint: '它在用行为提醒你，有些相处方式可以更新了' },
  { id: 'world', name: '世界', emoji: '🌍', desc: '圆满与连接', keywords: ['稳定', '完成', '归属'], petHint: '今天适合留下一个小记录，之后回看会很甜' }
]

const themes = [
  {
    id: 'love',
    name: '关系能量',
    icon: '💕',
    question: '它最近把我当成什么？',
    prompt: '解读宠物和主人近期的亲密关系、依赖感与回应方式。'
  },
  {
    id: 'career',
    name: '成长动能',
    icon: '🎖️',
    question: '它今天适合学点新东西吗？',
    prompt: '解读训练、探索、学习新技能和日常习惯养成。'
  },
  {
    id: 'health',
    name: '身心状态',
    icon: '🌿',
    question: '它的小情绪从哪里来？',
    prompt: '解读宠物今日身体感受、情绪稳定度和休息需求。'
  },
  {
    id: 'fortune',
    name: '小鱼干运',
    icon: '🪙',
    question: '今天有什么小幸运？',
    prompt: '解读零食、玩具、偶遇和主人生活里的轻松好运。'
  },
  {
    id: 'overall',
    name: '今日总运',
    icon: '✦',
    question: '今天该怎样陪它最好？',
    prompt: '综合解读今日宠物能量、陪伴重点和注意事项。'
  }
]

const positions = ['问题', '阻碍', '建议']
const DAILY_LIMIT = 3

const THEME_NAMES = themes.reduce((map, item) => {
  map[item.id] = item.name
  return map
}, {})

function getThemeById(id) {
  return themes.find(item => item.id === id) || themes[themes.length - 1]
}

function getTodayTarotKey(pet) {
  const petId = pet && pet.id ? pet.id : 'guest'
  return `tarot_${petId}_${storage.formatDate(new Date())}`
}

function pickUniqueCard(selectedCards) {
  const selectedIds = selectedCards.map(card => card.id)
  const candidates = tarotDeck.filter(card => selectedIds.indexOf(card.id) === -1)
  const pool = candidates.length ? candidates : tarotDeck
  return pool[Math.floor(Math.random() * pool.length)]
}

function enrichCard(card, position, index) {
  const reversed = Math.random() > 0.62
  return {
    ...card,
    position,
    orientation: reversed ? 'reversed' : 'upright',
    orientationText: reversed ? '逆位' : '正位',
    order: index + 1
  }
}

function createCardInsight(card, theme, petName) {
  const themeLead = {
    love: '这张牌把重点放在你们的回应方式上',
    career: '这张牌指向今天的探索欲和学习节奏',
    health: '这张牌提醒你关注它的身体信号和情绪边界',
    fortune: '这张牌把好运藏在一个小小的日常选择里',
    overall: '这张牌说明今天最该被照顾的能量'
  }
  const orientationTone = card.orientation === 'reversed'
    ? '牌面逆位，意思不是坏，而是提醒你把节奏放慢一点。'
    : '牌面正位，能量比较顺，适合顺着它的状态去回应。'

  return {
    position: card.position,
    cardName: card.name,
    emoji: card.emoji,
    orientationText: card.orientationText,
    keywords: card.keywords,
    title: `${card.position}：${card.name}${card.orientationText}`,
    text: `${themeLead[theme.id]}。${card.desc}带来的关键词是“${card.keywords.join('、')}”。${orientationTone}${petName}${card.petHint}。`
  }
}

function generateMockReading(themeId, cards, pet) {
  const theme = getThemeById(themeId)
  const petName = (pet && pet.name) || '毛孩子'
  const breed = pet && pet.breed ? pet.breed : ''
  const speciesText = pet && pet.species === 'dog' ? '狗狗' : '猫咪'
  const petLabel = breed ? `${breed}${speciesText}` : speciesText
  const insights = cards.map(card => createCardInsight(card, theme, petName))
  const keywords = cards.reduce((list, card) => list.concat(card.keywords.slice(0, 2)), []).slice(0, 5)

  const summary = `${petName}今天的牌阵主题是「${theme.name}」。三张牌显示，它不是单纯在撒娇或闹脾气，而是在用${petLabel}自己的方式确认安全感、节奏和陪伴质量。`
  const keeperNote = `给铲屎官的悄悄话：先做一个稳定的小动作，再给一个明确的回应，比如固定时间陪玩、轻声叫它名字，或把它喜欢的角落整理好。`
  const interpretation = `${insights.map(item => `【${item.position}】${item.cardName}${item.orientationText}\n${item.text}`).join('\n\n')}\n\n【综合】${summary}${theme.prompt}${keeperNote}`

  return {
    summary,
    keeperNote,
    cardInsights: insights,
    adviceChips: keywords,
    interpretation
  }
}

Page({
  data: {
    step: 'theme',
    themes,
    selectedTheme: null,
    selectedThemeName: '',
    selectedQuestion: '',
    cards: [],
    selectedCards: [],
    positions,
    interpretation: '',
    interpreting: false,
    themesAnimated: false,
    cardsAnimated: false,
    resultCardsAnimated: false,
    ritualReady: false,
    readingSummary: '',
    keeperNote: '',
    cardInsights: [],
    adviceChips: [],
    dailyCount: 0,
    dailyRemain: DAILY_LIMIT,
    dailyLimit: DAILY_LIMIT,
    petInfo: null
  },

  onLoad() {
    this.loadPetContext()
    setTimeout(() => {
      this.setData({ themesAnimated: true })
    }, 100)
  },

  onShow() {
    this.loadPetContext()
  },

  loadPetContext() {
    const pet = getApp().getCurrentPet()
    const todayKey = getTodayTarotKey(pet)
    const dailyCount = wx.getStorageSync(todayKey) || 0
    const petInfo = pet ? {
      name: pet.name,
      species: pet.species,
      speciesText: pet.species === 'dog' ? '狗狗' : '猫咪',
      breed: pet.breed || '',
      avatar: pet.avatar || ''
    } : null

    this.setData({
      petInfo,
      dailyCount,
      dailyRemain: Math.max(DAILY_LIMIT - dailyCount, 0)
    })
  },

  initCards() {
    const cards = Array.from({ length: 9 }, (_, index) => ({
      index,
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
    const themeId = e.currentTarget.dataset.theme
    const theme = getThemeById(themeId)

    this.setData({
      selectedTheme: theme.id,
      selectedThemeName: theme.name,
      selectedQuestion: theme.question
    })
  },

  onStartDraw() {
    if (!this.data.selectedTheme) {
      wx.showToast({ title: '先选一个想问的问题', icon: 'none' })
      return
    }

    if (this.data.dailyCount >= DAILY_LIMIT) {
      wx.showModal({
        title: '今日占卜次数已用完',
        content: '牌阵也需要休息，明天再让毛孩子帮你抽吧。',
        showCancel: false
      })
      return
    }

    this.initCards()
    this.setData({
      step: 'draw',
      cardsAnimated: false,
      ritualReady: false,
      interpretation: '',
      readingSummary: '',
      keeperNote: '',
      cardInsights: [],
      adviceChips: []
    })
  },

  onRitualHold() {
    if (this.data.ritualReady) return

    wx.vibrateShort({ type: 'light' })
    this.setData({
      ritualReady: true,
      cardsAnimated: true
    })
  },

  onRitualTap() {
    if (!this.data.ritualReady) {
      wx.showToast({ title: '长按猫爪召唤牌阵', icon: 'none' })
    }
  },

  onCardTap(e) {
    if (!this.data.ritualReady) {
      this.onRitualTap()
      return
    }

    const index = e.currentTarget.dataset.index
    const { cards, selectedCards } = this.data

    if (selectedCards.length >= 3) return
    if (cards[index].flipped || cards[index].floating) return

    const baseCard = pickUniqueCard(selectedCards)
    const card = enrichCard(baseCard, positions[selectedCards.length], selectedCards.length)
    const newCards = [...cards]
    newCards[index] = {
      ...newCards[index],
      floating: true,
      flipped: true,
      emoji: card.emoji,
      name: card.name,
      id: card.id
    }

    this.setData({ cards: newCards })

    setTimeout(() => {
      const nextCards = [...this.data.cards]
      const nextSelectedCards = [...this.data.selectedCards, card]
      nextCards[index] = {
        ...nextCards[index],
        floating: false,
        selected: true
      }

      this.setData({
        cards: nextCards,
        selectedCards: nextSelectedCards
      })

      if (nextSelectedCards.length === 3) {
        wx.vibrateShort({ type: 'medium' })
        wx.showToast({ title: '牌阵完成', icon: 'success' })
      }
    }, 760)
  },

  onReveal() {
    if (this.data.selectedCards.length !== 3) {
      wx.showToast({ title: '请选择三张牌', icon: 'none' })
      return
    }

    const pet = getApp().getCurrentPet()
    const todayKey = getTodayTarotKey(pet)
    const todayCount = wx.getStorageSync(todayKey) || 0

    if (todayCount >= DAILY_LIMIT) {
      wx.showModal({
        title: '今日占卜次数已用完',
        content: '牌阵也需要休息，明天再来吧。',
        showCancel: false
      })
      return
    }

    this.setData({
      step: 'result',
      interpreting: true,
      resultCardsAnimated: true
    })

    wx.setStorageSync(todayKey, todayCount + 1)
    this.setData({
      dailyCount: todayCount + 1,
      dailyRemain: Math.max(DAILY_LIMIT - todayCount - 1, 0)
    })

    setTimeout(() => {
      const { selectedCards, selectedTheme } = this.data
      const reading = generateMockReading(selectedTheme, selectedCards, pet)

      this.setData({
        ...reading,
        interpreting: false
      })

      if (pet) {
        storage.addTarotReading({
          pet_id: pet.id,
          theme: selectedTheme,
          question: this.data.selectedQuestion,
          cards: selectedCards.map(card => ({
            position: card.position,
            card_id: card.id,
            card_name: card.name,
            emoji: card.emoji,
            orientation: card.orientation,
            orientationText: card.orientationText
          })),
          summary: reading.summary,
          ai_interpretation: reading.interpretation
        })
      }
    }, 1800)
  },

  onShare() {
    const { selectedCards, selectedTheme, interpretation, readingSummary, selectedQuestion, keeperNote } = this.data
    if (!selectedCards.length || !interpretation) {
      wx.showToast({ title: '暂无结果可分享', icon: 'none' })
      return
    }

    const pet = getApp().getCurrentPet()
    const reading = {
      theme: selectedTheme,
      themeName: THEME_NAMES[selectedTheme] || '今日总运',
      question: selectedQuestion,
      summary: readingSummary,
      keeperNote,
      cards: selectedCards.map(card => ({
        position: card.position,
        card_id: card.id,
        card_name: card.name,
        emoji: card.emoji,
        orientationText: card.orientationText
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
              content: '图片已生成，长按保存分享。',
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
    this.loadPetContext()

    if (this.data.dailyCount >= DAILY_LIMIT) {
      wx.showModal({
        title: '今日占卜次数已用完',
        content: '牌阵也需要休息，明天再让毛孩子帮你抽吧。',
        showCancel: false
      })
      return
    }

    this.setData({
      step: 'theme',
      selectedTheme: null,
      selectedThemeName: '',
      selectedQuestion: '',
      interpretation: '',
      selectedCards: [],
      themesAnimated: false,
      cardsAnimated: false,
      resultCardsAnimated: false,
      ritualReady: false,
      readingSummary: '',
      keeperNote: '',
      cardInsights: [],
      adviceChips: []
    })

    setTimeout(() => {
      this.setData({ themesAnimated: true })
    }, 100)
  }
})
