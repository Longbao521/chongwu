// index.js
Page({
  data: {
    petInfo: {
      name: '豆豆',
      avatar: '',
      species: 'dog',
      speciesText: '🐶 狗狗'
    }
  },

  onLoad() {
    this.loadPetInfo()
  },

  onShow() {
    this.loadPetInfo()
  },

  onPetCardTap() {
    wx.navigateTo({
      url: '/pages/pet-profile/pet-profile'
    })
  },

  onMbtiTap() {
    wx.navigateTo({
      url: '/pages/pet-mbti/pet-mbti'
    })
  },

  onTarotTap() {
    wx.navigateTo({
      url: '/pages/pet-tarot/pet-tarot'
    })
  },

  onDiaryTap() {
    wx.navigateTo({
      url: '/pages/pet-diary/pet-diary'
    })
  },

  loadPetInfo() {
    // TODO: 从本地存储或后端获取宠物信息
    const petInfo = wx.getStorageSync('petInfo')
    if (petInfo) {
      this.setData({ petInfo })
    }
  }
})