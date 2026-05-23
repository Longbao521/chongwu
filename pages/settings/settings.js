// settings.js
const storage = require('../../utils/storage.js')

Page({
  data: {
    pushEnabled: true,
    pushTime: '08:00',
    darkMode: false,
    petName: ''
  },

  onLoad() {
    this.loadSettings()
  },

  onShow() {
    this.loadPetInfo()
  },

  loadPetInfo() {
    const app = getApp()
    const pet = app.getCurrentPet()
    if (pet) {
      this.setData({ petName: pet.name })
    }
  },

  loadSettings() {
    const settings = storage.getSettings()
    this.setData({
      pushEnabled: settings.pushEnabled,
      pushTime: settings.pushTime || '08:00',
      darkMode: settings.theme === 'dark'
    })
  },

  onPushChange(e) {
    const pushEnabled = e.detail.value
    const settings = storage.getSettings()
    settings.pushEnabled = pushEnabled
    storage.saveSettings(settings)
    this.setData({ pushEnabled })
    wx.showToast({
      title: pushEnabled ? '已开启推送' : '已关闭推送',
      icon: 'success'
    })
  },

  onPushTimeChange(e) {
    const pushTime = e.detail.value
    const settings = storage.getSettings()
    settings.pushTime = pushTime
    storage.saveSettings(settings)
    this.setData({ pushTime })
    wx.showToast({
      title: '推送时间已设置',
      icon: 'success'
    })
  },

  onDarkModeChange(e) {
    const darkMode = e.detail.value
    const settings = storage.getSettings()
    settings.theme = darkMode ? 'dark' : 'light'
    storage.saveSettings(settings)
    this.setData({ darkMode })
    // 注意：微信小程序主题切换需要更多配置，这里只是存储
    wx.showToast({
      title: darkMode ? '已开启深色模式' : '已关闭深色模式',
      icon: 'success'
    })
  },

  onPetProfileTap() {
    wx.navigateTo({
      url: '/pages/pet-profile/pet-profile'
    })
  },

  onAccountTap() {
    wx.showModal({
      title: '账号信息',
      content: '微信授权信息\n您已授权使用本小程序',
      showCancel: false
    })
  },

  onAboutTap() {
    wx.showModal({
      title: '关于我们',
      content: '宠物智能助手\n\n一款为爱宠打造的AI互动小程序\n\n为您提供:\n• 每日运势\n• 塔罗占卜\n• 宠物日记\n• 趣味测试\n\n让每一次陪伴更有趣！',
      showCancel: false
    })
  },

  onProtocolTap() {
    wx.showModal({
      title: '用户协议',
      content: '用户协议\n\n1. 请妥善保管您的账号信息\n2. 本小程序仅供娱乐使用\n3. AI生成内容仅供参考\n4. 请遵守微信小程序相关规范',
      showCancel: false
    })
  },

  onPrivacyTap() {
    wx.showModal({
      title: '隐私政策',
      content: '隐私政策\n\n我们收集以下信息:\n• 宠物档案信息\n• 日记记录\n• 测试结果\n\n这些信息仅存储在本地设备，不会上传至服务器。',
      showCancel: false
    })
  },

  onClearCache() {
    wx.showModal({
      title: '确认清除',
      content: '确定要清除本地缓存吗？您的宠物档案和日记记录不会丢失。',
      success: res => {
        if (res.confirm) {
          wx.clearStorage({
            success: () => {
              wx.showToast({
                title: '缓存已清除',
                icon: 'success'
              })
              // 重新初始化
              getApp().refreshGlobalData()
            }
          })
        }
      }
    })
  }
})