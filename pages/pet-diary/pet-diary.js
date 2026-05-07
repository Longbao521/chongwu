// pet-diary.js
Page({
  data: {
    diaries: [
      {
        id: '1',
        date: '2024/05/01',
        content: '今天带豆豆去了公园，它第一次看到其他狗狗，有点紧张但最后还是玩得很开心！',
        ai_summary: '豆豆今天迈出了社交第一步，在公园认识了新朋友！',
        milestone: '第一次社交'
      },
      {
        id: '2',
        date: '2024/05/03',
        content: '豆豆今天学会了握手，太聪明了！',
        ai_summary: '豆豆掌握了新技能，聪明指数+1！',
        milestone: '学会握手'
      }
    ]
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

  onLoad() {
    this.loadDiaries()
  },

  onShow() {
    this.loadDiaries()
  },

  loadDiaries() {
    // TODO: 调用后端 API 获取日记列表
  }
})