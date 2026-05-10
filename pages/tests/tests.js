// tests.js
Page({
  data: {
    testTypes: {
      pastlife: { name: '猫咪前世今生', questions: 8 },
      fate: { name: '主人缘分指数', questions: 6 },
      hidden: { name: '猫咪隐藏性格', questions: 10 },
      weekly: { name: '本周测试主题', questions: 5 }
    }
  },

  onTestTap(e) {
    const type = e.currentTarget.dataset.type
    const test = this.data.testTypes[type]
    if (test) {
      wx.showToast({ title: `${test.name}开发中`, icon: 'none' })
      // wx.navigateTo({
      //   url: `/pages/tests/do/do?type=${type}&questions=${test.questions}`
      // })
    }
  },

  onHistoryTap() {
    wx.showToast({ title: '历史记录开发中', icon: 'none' })
    // wx.navigateTo({
    //   url: '/pages/history/history?type=tests'
    // })
  }
})