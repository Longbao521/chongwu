// app.js
const storage = require('./utils/storage.js')

App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 初始化全局数据
    this.initGlobalData()
  },

  globalData: {
    currentPet: null,
    pets: []
  },

  // 初始化全局数据
  initGlobalData() {
    const pets = storage.getPets()
    const currentPetId = storage.getCurrentPetId()
    let currentPet = null

    if (currentPetId) {
      currentPet = pets.find(p => p.id === currentPetId) || null
    }

    // 如果没有当前选中但有猫，选第一只
    if (!currentPet && pets.length > 0) {
      currentPet = pets[0]
      storage.setCurrentPetId(currentPet.id)
    }

    this.globalData.pets = pets
    this.globalData.currentPet = currentPet
  },

  // 刷新全局数据
  refreshGlobalData() {
    this.initGlobalData()
  },

  // 切换当前猫咪
  switchPet(petId) {
    if (storage.switchPet(petId)) {
      this.refreshGlobalData()
      return true
    }
    return false
  },

  // 获取当前猫咪
  getCurrentPet() {
    if (!this.globalData.currentPet) {
      this.initGlobalData()
    }
    return this.globalData.currentPet
  }
})