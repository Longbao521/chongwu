// tests.js
Page({
  data: {
    testTypes: {
      pastlife: { name: '猫咪前世今生', questions: 8, desc: '揭秘猫咪的前世身份' },
      fate: { name: '主人缘分指数', questions: 6, desc: '测算你们的缘分分数' },
      hidden: { name: '猫咪隐藏性格', questions: 10, desc: '发现不为人知的一面' },
      weekly: { name: '本周测试主题', questions: 5, desc: '每周一更新' }
    }
  },

  onTestTap(e) {
    const type = e.currentTarget.dataset.type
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