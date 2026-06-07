const storage = require('../../utils/storage.js')
const petTarot = require('../../utils/petTarot.js')

const BACK_CARD_COUNT = 23
const DEFAULT_QUESTION = '它今天在想什么？'

function buildBackCards() {
  const center = (BACK_CARD_COUNT - 1) / 2
  return Array.from({ length: BACK_CARD_COUNT }, (_, index) => ({
    index,
    angle: (index - center) * 5.2,
    x: (index - center) * 24,
    y: Math.abs(index - center) * 3.2,
    selected: false
  }))
}

function normalizeQuestion(question) {
  const text = String(question || '').trim()
  return text || DEFAULT_QUESTION
}

Page({
  data: {
    step: 'ask',
    question: '',
    questionOptions: petTarot.QUESTION_OPTIONS,
    selectedQuestionId: '',
    backCards: buildBackCards(),
    selectedBackCards: [],
    cards: [],
    cardInsights: [],
    readingSummary: '',
    keeperNote: '',
    adviceChips: [],
    sourceTitle: petTarot.tarotSource.title
  },

  onLoad() {
    this.ensurePetContext()
  },

  onShow() {
    this.ensurePetContext()
  },

  ensurePetContext() {
    const app = getApp()
    app.refreshGlobalData()
    const pet = app.getCurrentPet()

    if (!pet) {
      if (this.missingPetPromptVisible) return false
      this.missingPetPromptVisible = true

      wx.showModal({
        title: '请先添加宠物',
        content: '塔罗解读需要先有一个宠物档案。',
        confirmText: '去添加',
        showCancel: false,
        success: () => {
          wx.navigateTo({ url: '/pages/pet-profile/pet-profile' })
        },
        complete: () => {
          this.missingPetPromptVisible = false
        }
      })
      return false
    }

    return true
  },

  onBackTap() {
    wx.navigateBack({
      fail: () => wx.switchTab({ url: '/pages/index/index' })
    })
  },

  onHelpTap() {
    wx.showModal({
      title: '如何抽牌',
      content: '先写下问题，轻触牌堆洗牌，再从扇形牌阵中选择三张牌。牌阵会从问题、阻碍、建议三个位置回应你。',
      showCancel: false
    })
  },

  onQuestionInput(e) {
    this.setData({
      question: e.detail.value,
      selectedQuestionId: ''
    })
  },

  onQuestionTap(e) {
    const id = e.currentTarget.dataset.id
    const option = this.data.questionOptions.find(item => item.id === id)
    if (!option) return

    this.setData({
      question: option.question,
      selectedQuestionId: id
    })
  },

  onStartShuffle() {
    if (!this.ensurePetContext()) return

    this.setData({
      step: 'shuffle',
      question: normalizeQuestion(this.data.question),
      backCards: buildBackCards(),
      selectedBackCards: [],
      cards: [],
      cardInsights: [],
      readingSummary: '',
      keeperNote: '',
      adviceChips: []
    })
  },

  onShuffleTap() {
    if (this.data.step !== 'shuffle') return
    wx.vibrateShort({ type: 'light' })
    this.setData({ step: 'ready' })
  },

  onReadyTap() {
    if (this.data.step !== 'ready') return
    this.setData({
      step: 'select',
      backCards: buildBackCards(),
      selectedBackCards: []
    })
  },

  onBackCardTap(e) {
    if (this.data.step !== 'select') return

    const index = Number(e.currentTarget.dataset.index)
    const { selectedBackCards } = this.data

    if (selectedBackCards.indexOf(index) !== -1) return
    if (selectedBackCards.length >= 3) return

    const nextSelected = selectedBackCards.concat(index)
    const nextCards = this.data.backCards.map(card => ({
      ...card,
      selected: nextSelected.indexOf(card.index) !== -1
    }))

    this.setData({
      selectedBackCards: nextSelected,
      backCards: nextCards
    })

    if (nextSelected.length === 3) {
      wx.vibrateShort({ type: 'medium' })
    }
  },

  onRevealTap() {
    if (this.data.selectedBackCards.length !== 3) {
      wx.showToast({ title: '请选择三张牌', icon: 'none' })
      return
    }

    const pet = getApp().getCurrentPet()
    if (!pet) {
      this.ensurePetContext()
      return
    }

    const petProfile = {
      type: pet.species === 'dog' ? 'dog' : 'cat',
      name: pet.name,
      breed: pet.breed || ''
    }
    const cards = petTarot.drawTarotCards()
    const reading = petTarot.buildPetTarotReading(normalizeQuestion(this.data.question), petProfile, cards)

    this.setData({
      step: 'result',
      cards: reading.cards,
      cardInsights: reading.cardInsights,
      readingSummary: reading.summary,
      keeperNote: reading.keeperNote,
      adviceChips: reading.adviceChips
    })

    storage.addTarotReading({
      pet_id: pet.id,
      theme: 'pet',
      question: reading.question,
      cards: reading.cards.map(card => ({
        position: card.position,
        card_id: card.id,
        card_name: card.name,
        emoji: card.mark,
        card_mark: card.mark,
        image: card.image,
        orientation: card.orientation,
        orientationText: card.orientation
      })),
      summary: reading.summary,
      ai_interpretation: reading.interpretation
    })
  },

  onAgainTap() {
    this.setData({
      step: 'ask',
      question: '',
      selectedQuestionId: '',
      backCards: buildBackCards(),
      selectedBackCards: [],
      cards: [],
      cardInsights: [],
      readingSummary: '',
      keeperNote: '',
      adviceChips: []
    })
  }
})
