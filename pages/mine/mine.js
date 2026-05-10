// mine.js
const app = getApp()
const storage = require('../../utils/storage.js')

Page({
  data: {
    pets: [],
    currentPetId: null,
    currentPetName: '',
    diaryCount: 0,
    tarotCount: 0,
    testCount: 0
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    app.refreshGlobalData()

    const pets = app.globalData.pets
    const currentPet = app.getCurrentPet()
    const currentPetId = currentPet ? currentPet.id : null
    const currentPetName = currentPet ? currentPet.name : ''

    // 获取各类型记录数量
    let diaryCount = 0
    let tarotCount = 0
    let testCount = 0

    if (currentPetId) {
      const diaries = storage.getDiaries(currentPetId)
      const tarots = storage.getTarotReadings(currentPetId)
      const tests = storage.getTestResults(currentPetId)

      diaryCount = diaries.length
      tarotCount = tarots.length
      testCount = tests.length
    }

    this.setData({
      pets,
      currentPetId,
      currentPetName,
      diaryCount,
      tarotCount,
      testCount
    })
  },

  onSwitchCat(e) {
    const id = e.currentTarget.dataset.id
    app.switchPet(id)
    this.loadData()
  },

  onAddCat() {
    wx.navigateTo({
      url: '/pages/pet-profile/pet-profile'
    })
  },

  onMenuTap(e) {
    const type = e.currentTarget.dataset.type
    switch (type) {
      case 'history':
        wx.showToast({ title: '历史记录开发中', icon: 'none' })
        break
      case 'settings':
        wx.showToast({ title: '设置开发中', icon: 'none' })
        break
      case 'about':
        wx.showToast({ title: '关于开发中', icon: 'none' })
        break
    }
  }
})