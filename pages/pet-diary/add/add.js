// add.js
const storage = require('../../../utils/storage.js')

// Mock AI摘要生成
const MOODS = ['😊', '😌', '😴', '😼', '😾', '🥺']
const MOOD_LABELS = {
  '😊': '开心', '😌': '平静', '😴': '慵懒', '😼': '调皮', '😾': '生气', '🥺': '委屈'
}

const SUMMARIES = [
  '今天是小家伙状态很好的一天，和主人的互动非常愉快！',
  '整体来看今天比较平静，猫咪享受了悠闲的时光。',
  '今天有些特别的事情发生，值得记录下来哦～',
  '猫咪今天活力十足，是充满正能量的一天！'
]

const MILESTONES = [
  '心情愉悦', '活力满满', '安静享受', '调皮捣蛋', '特别粘人', '独自探索'
]

Page({
  data: {
    content: '',
    mood: '',
    moodLabel: '',
    moodEmojis: MOODS
  },

  onLoad(options) {
    const { id } = options
    if (id) {
      this.setData({ diaryId: id, editing: true })
      this.loadDiary(id)
    }
  },

  onMoodSelect(e) {
    const mood = e.currentTarget.dataset.mood
    this.setData({
      mood,
      moodLabel: MOOD_LABELS[mood] || ''
    })
  },

  onDietTagToggle(e) {
    const tag = e.currentTarget.dataset.tag
    const { dietTags } = this.data
    const index = dietTags.indexOf(tag)
    if (index > -1) {
      dietTags.splice(index, 1)
    } else {
      if (dietTags.length < 2) {
        dietTags.push(tag)
      }
    }
    this.setData({ dietTags })
  },

  onActivityTagToggle(e) {
    const tag = e.currentTarget.dataset.tag
    const { activityTags } = this.data
    const index = activityTags.indexOf(tag)
    if (index > -1) {
      activityTags.splice(index, 1)
    } else {
      if (activityTags.length < 2) {
        activityTags.push(tag)
      }
    }
    this.setData({ activityTags })
  },

  onContentInput(e) {
    this.setData({ content: e.detail.value })
  },

  onAddPhoto() {
    if (this.data.photos.length >= 3) {
      wx.showToast({ title: '最多上传3张照片', icon: 'none' })
      return
    }
    wx.chooseMedia({
      count: 3 - this.data.photos.length,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: res => {
        const newPhotos = res.tempFiles.map(f => f.tempFilePath)
        this.setData({
          photos: [...this.data.photos, ...newPhotos]
        })
      }
    })
  },

  onRemovePhoto(e) {
    const index = e.currentTarget.dataset.index
    const photos = [...this.data.photos]
    photos.splice(index, 1)
    this.setData({ photos })
  },

  onSubmit() {
    const { content, mood, moodLabel, dietTags, activityTags, photos, editing, diaryId } = this.data

    if (!content) {
      wx.showToast({ title: '请输入日记内容', icon: 'none' })
      return
    }

    if (!mood) {
      wx.showToast({ title: '请选择猫咪心情', icon: 'none' })
      return
    }

    const pet = getApp().getCurrentPet()
    if (!pet) {
      wx.showToast({ title: '请先添加宠物', icon: 'none' })
      return
    }

    // 生成Mock AI摘要
    const aiSummary = SUMMARIES[Math.floor(Math.random() * SUMMARIES.length)]
    const aiMilestone = MILESTONES[Math.floor(Math.random() * MILESTONES.length)]

    const diaryData = {
      pet_id: pet.id,
      content,
      mood: mood + ' ' + moodLabel,
      diet_tags: dietTags,
      activity_tags: activityTags,
      photos,
      ai_summary: aiSummary,
      ai_milestone: aiMilestone
    }

    if (editing && diaryId) {
      storage.updateDiary(diaryId, diaryData)
    } else {
      storage.addDiary(diaryData)
    }

    wx.showToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => {
      wx.navigateBack()
    }, 1500)
  },

  loadDiary(id) {
    const diaries = wx.getStorageSync('diaries') || []
    const diary = diaries.find(d => d.id === id)
    if (diary) {
      this.setData({
        content: diary.content || '',
        mood: diary.mood ? diary.mood.split(' ')[0] : '',
        moodLabel: diary.mood ? diary.mood.split(' ')[1] : '',
        dietTags: diary.diet_tags || [],
        activityTags: diary.activity_tags || [],
        photos: diary.photos || [],
        aiSummary: diary.ai_summary || '',
        aiMilestone: diary.ai_milestone || ''
      })
    }
  }
})