// tests.js
Page({
  data: {
    testTypes: {
      pastlife: { name: '猫咪前世今生', questions: 8, desc: '揭秘猫咪的前世身份', emoji: '🌟' },
      fate: { name: '主人缘分指数', questions: 6, desc: '测算你们的缘分分数', emoji: '💕' },
      hidden: { name: '猫咪隐藏性格', questions: 10, desc: '发现不为人知的一面', emoji: '🔮' },
      weekly: { name: '本周限定测试', questions: 5, desc: '每周一更新', emoji: '📅' },
      holiday: { name: '节日特别测试', questions: 5, desc: '节日限定主题', emoji: '🎉' }
    }
  },

  onTestTap(e) {
    const type = e.currentTarget.dataset.type
    if (type === 'pet-mbti') {
      wx.navigateTo({
        url: '/pages/pet-mbti/pet-mbti'
      })
      return
    }

    const test = this.data.testTypes[type]
    if (test) {
      wx.navigateTo({
        url: `/pages/tests/do/do?type=${type}&count=${test.questions}`
      })
    }
  },

  onHistoryTap() {
    wx.navigateTo({
      url: '/pages/history/history?tab=test'
    })
  }
})
