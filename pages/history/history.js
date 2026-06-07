// history.js
const storage = require('../../utils/storage.js')

const THEME_NAMES = {
  'love': '感情运势',
  'career': '事业运势',
  'health': '健康运势',
  'fortune': '财运',
  'overall': '今日总运',
  'pet': '宠物塔罗'
}

Page({
  data: {
    tabs: [
      { id: 'tarot', name: '塔罗', icon: '🔮' },
      { id: 'diary', name: '日记', icon: '📖' },
      { id: 'test', name: '测试', icon: '🧪' }
    ],
    currentTab: 'tarot',
    tarotRecords: [],
    diaryRecords: [],
    testRecords: []
  },

  onLoad() {
    this.loadRecords()
  },

  onShow() {
    this.loadRecords()
  },

  onTabChange(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({ currentTab: tab })
    this.loadRecords()
  },

  loadRecords() {
    const app = getApp()
    const pet = app.getCurrentPet()
    if (!pet) {
      this.setData({
        tarotRecords: [],
        diaryRecords: [],
        testRecords: []
      })
      return
    }

    const petId = pet.id

    // 加载塔罗记录
    const tarots = storage.getTarotReadings(petId)
    const tarotRecords = tarots.map(t => ({
      ...t,
      dateStr: this.formatDate(new Date(t.created_at)),
      themeName: THEME_NAMES[t.theme] || '综合运势'
    }))

    // 加载日记记录
    const diaries = storage.getDiaries(petId)
    const diaryRecords = diaries.map(d => ({
      ...d,
      dateStr: this.formatDate(new Date(d.created_at))
    }))

    // 加载测试记录
    const tests = storage.getTestResults(petId)
    const testRecords = tests.map(t => ({
      ...t,
      dateStr: this.formatDate(new Date(t.created_at))
    }))

    this.setData({
      tarotRecords,
      diaryRecords,
      testRecords
    })
  },

  formatDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}/${month}/${day}`
  },

  onViewTarot(e) {
    wx.showToast({ title: '查看详情开发中', icon: 'none' })
  },

  onViewDiary(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/pet-diary/add/add?id=${id}`
    })
  }
})
