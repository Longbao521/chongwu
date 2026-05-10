// pet-diary.js
const storage = require('../../utils/storage.js')

Page({
  data: {
    diaries: [],
    viewMode: 'list', // list | calendar
    currentMonth: '',
    calendarDays: []
  },

  onLoad() {
    this.initCalendar()
  },

  onShow() {
    this.loadDiaries()
  },

  initCalendar() {
    const now = new Date()
    const year = now.getFullYear()
    const month = now.getMonth() + 1
    this.setData({ currentMonth: `${year}年${month}月` })
    this.generateCalendarDays(year, month)
  },

  generateCalendarDays(year, month) {
    const firstDay = new Date(year, month - 1, 1).getDay()
    const daysInMonth = new Date(year, month, 0).getDate()

    const days = []
    // 填充空白
    for (let i = 0; i < firstDay; i++) {
      days.push({ day: '', empty: true })
    }
    // 填充日期
    for (let d = 1; d <= daysInMonth; d++) {
      days.push({ day: d, empty: false })
    }
    this.setData({ calendarDays: days })
  },

  loadDiaries() {
    const app = getApp()
    const pet = app.getCurrentPet()
    if (!pet) {
      this.setData({ diaries: [] })
      return
    }

    const diaries = storage.getDiaries(pet.id)
    // 格式化日期显示
    const formattedDiaries = diaries.map(d => ({
      ...d,
      date: this.formatDate(new Date(d.created_at))
    }))
    this.setData({ diaries: formattedDiaries })
  },

  formatDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}/${month}/${day}`
  },

  onViewModeChange(e) {
    const mode = e.currentTarget.dataset.mode
    this.setData({ viewMode: mode })
  },

  onAddDiary() {
    wx.navigateTo({
      url: '/pages/pet-diary/add/add'
    })
  },

  onViewDiary(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/pet-diary/add/add?id=${id}`
    })
  },

  onDeleteDiary(e) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: '确认删除',
      content: '删除后无法恢复，确定要删除吗？',
      success: res => {
        if (res.confirm) {
          storage.deleteDiary(id)
          this.loadDiaries()
          wx.showToast({ title: '已删除', icon: 'success' })
        }
      }
    })
  }
})