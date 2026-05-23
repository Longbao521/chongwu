// add.js
const storage = require('../../../utils/storage.js')

// Mock AI摘要生成
const MOODS = ['😊', '😌', '😴', '😼', '😾', '🥺']
const MOOD_LABELS = {
  '😊': '开心', '😌': '平静', '😴': '慵懒', '😼': '调皮', '😾': '生气', '🥺': '委屈'
}

// 基于内容的AI摘要生成
function generateDiarySummary(content, mood, moodLabel, dietTags, activityTags, pet) {
  const petName = (pet && pet.name) || '猫咪'
  const summaries = []

  // 根据心情生成
  if (mood === '😊') {
    summaries.push(`${petName}今天心情很好！`)
    if (activityTags.includes('运动多')) {
      summaries.push('看来精力充沛，玩得很开心！')
    } else if (activityTags.includes('宅家')) {
      summaries.push('安静享受着与主人的温馨时光。')
    }
  } else if (mood === '😌') {
    summaries.push(`${petName}今天状态平静，`)
    if (dietTags.includes('食欲好')) {
      summaries.push('食欲也不错，是个舒适的一天。')
    } else {
      summaries.push('享受着悠闲的节奏。')
    }
  } else if (mood === '😴') {
    summaries.push(`${petName}今天比较慵懒，`)
    if (dietTags.includes('食欲差')) {
      summaries.push('可能有些犯困，食欲一般。')
    } else {
      summaries.push('充分休息中。')
    }
  } else if (mood === '😼') {
    summaries.push(`调皮的${petName}今天也很活跃！`)
    if (content.includes('跑') || content.includes('跳')) {
      summaries.push('在家里跑来跑去，探索欲望很强。')
    } else {
      summaries.push('各种小动作让主人忍俊不禁。')
    }
  } else if (mood === '😾') {
    summaries.push(`${petName}今天心情一般，`)
    if (dietTags.includes('挑食')) {
      summaries.push('对食物比较挑剔。')
    } else {
      summaries.push('可能需要更多的关注和安慰。')
    }
  } else if (mood === '🥺') {
    summaries.push(`${petName}今天有些委屈巴巴的，`)
    if (activityTags.includes('宅家')) {
      summaries.push('可能是因为整天待在家里有点无聊。')
    } else {
      summaries.push('希望得到更多的宠爱～')
    }
  }

  // 根据饮食补充
  if (dietTags.includes('食欲好') && mood !== '😴') {
    summaries.push('食欲大开，是个好兆头！')
  } else if (dietTags.includes('食欲差')) {
    summaries.push('建议观察一下是否有身体不适。')
  } else if (dietTags.includes('挑食')) {
    summaries.push('小挑食鬼上线了~')
  }

  return summaries.join('').substring(0, 60) || '今日也是陪伴的一天～'
}

// 生成里程碑标签
function generateMilestone(content, mood, dietTags) {
  const milestones = []

  if (content.includes('第一次') || content.includes('首次')) {
    milestones.push('🏆 里程碑时刻')
  }
  if (content.includes('客人') || content.includes('朋友')) {
    milestones.push('🎭 社交达人')
  }
  if (content.includes('新玩具') || content.includes('买')) {
    milestones.push('🎁 开新礼物')
  }
  if (mood === '😼' && Math.random() > 0.5) {
    milestones.push('😸 调皮捣蛋')
  }
  if (mood === '😊' && dietTags.includes('食欲好')) {
    milestones.push('🍽️ 胃口大开')
  }
  if (content.includes('睡觉') || content.includes('睡')) {
    milestones.push('😴 慵懒时光')
  }
  if (content.includes('跑') || content.includes('跳')) {
    milestones.push('⚡ 活力满满')
  }

  if (milestones.length === 0) {
    milestones.push('💝 温馨日常')
  }

  return milestones[0]
}

Page({
  data: {
    content: '',
    mood: '',
    moodLabel: '',
    moodEmojis: MOODS,
    dietTags: [],
    activityTags: [],
    photos: [],
    aiSummary: '',
    aiMilestone: '',
    editing: false,
    diaryId: null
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

    wx.showLoading({ title: 'AI分析中...' })

    // 模拟AI生成摘要（实际接入时替换为真实API调用）
    setTimeout(() => {
      const aiSummary = generateDiarySummary(content, mood, moodLabel, dietTags, activityTags, pet)
      const aiMilestone = generateMilestone(content, mood, dietTags)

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

      wx.hideLoading()
      wx.showToast({ title: '保存成功', icon: 'success' })
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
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