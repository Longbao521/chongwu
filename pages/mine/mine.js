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
    wx.showToast({ title: '已切换', icon: 'success' })
  },

  onAddCat() {
    wx.navigateTo({
      url: '/pages/pet-profile/pet-profile'
    })
  },

  onEditCat(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/pet-profile/pet-profile?id=' + id
    })
  },

  onDeleteCat(e) {
    const id = e.currentTarget.dataset.id
    const pets = this.data.pets
    const pet = pets.find(p => p.id === id)
    if (!pet) return

    wx.showModal({
      title: '确认删除',
      content: `确定要删除猫咪"${pet.name}"吗？删除后无法恢复。`,
      success: res => {
        if (res.confirm) {
          storage.deletePet(id)
          app.refreshGlobalData()
          this.loadData()
          wx.showToast({ title: '已删除', icon: 'success' })
        }
      }
    })
  },

  onMenuTap(e) {
    const type = e.currentTarget.dataset.type
    switch (type) {
      case 'history':
        wx.navigateTo({
          url: '/pages/history/history'
        })
        break
      case 'settings':
        wx.navigateTo({
          url: '/pages/settings/settings'
        })
        break
      case 'about':
        wx.showToast({ title: '关于开发中', icon: 'none' })
        break
    }
  }
})