// add.js
Page({
  data: {
    content: '',
    photos: [],
    aiSummary: '',
    milestone: ''
  },

  onLoad(options) {
    const { id } = options
    if (id) {
      this.setData({ diaryId: id })
      this.loadDiary(id)
    }
  },

  onContentInput(e) {
    this.setData({ content: e.detail.value })
    this.generateAIHelp()
  },

  onAddPhoto() {
    if (this.data.photos.length >= 9) {
      wx.showToast({ title: '最多上传9张照片', icon: 'none' })
      return
    }
    wx.chooseMedia({
      count: 9 - this.data.photos.length,
      mediaType: ['image'],
      success: res => {
        const newPhotos = res.tempFiles.map(f => f.tempFilePath)
        this.setData({
          photos: [...this.data.photos, ...newPhotos]
        })
      }
    })
  },

  generateAIHelp() {
    // TODO: 调用后端 API 获取 AI 摘要
    // 这里可以做一个防抖处理
  },

  onSubmit() {
    const { content, photos } = this.data
    if (!content) {
      wx.showToast({ title: '请输入日记内容', icon: 'none' })
      return
    }

    // TODO: 调用后端 API 保存日记，触发 AI 摘要生成
    wx.showToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => {
      wx.navigateBack()
    }, 1500)
  },

  loadDiary(id) {
    // TODO: 调用后端 API 获取日记详情
  }
})