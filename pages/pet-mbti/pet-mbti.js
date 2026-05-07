// pet-mbti.js
Page({
  data: {
    step: 'start',
    currentQuestionIndex: 0,
    answers: [],
    questions: [
      {
        title: '你家宠物平时最喜欢的活动是？',
        options: [
          { label: '独自安静待着，晒太阳或发呆', value: 'I' },
          { label: '和主人或别的宠物一起玩', value: 'E' }
        ]
      },
      {
        title: '面对陌生人来访，宠物的反应是？',
        options: [
          { label: '警惕地观察，保持距离', value: 'S' },
          { label: '兴奋地凑上去打招呼', value: 'N' }
        ]
      },
      {
        title: '你家宠物更看重？',
        options: [
          { label: '稳定的日常和确定的安全感', value: 'S' },
          { label: '新鲜刺激和意外的惊喜', value: 'N' }
        ]
      },
      {
        title: '当宠物想要某样东西时，它会？',
        options: [
          { label: '直接用行为表达需求（叫、蹭、推）', value: 'T' },
          { label: '用撒娇或示弱来软化你', value: 'F' }
        ]
      },
      {
        title: '带宠物出门遛弯时，它通常？',
        options: [
          { label: '按自己的路线走，主人跟着它', value: 'J' },
          { label: '四处探索，随性溜达', value: 'P' }
        ]
      }
    ],
    mbtiResult: {
      type: 'INTJ',
      label: '傲娇小公主',
      traits: ['独立', '高冷', '专注'],
      interaction_tips: ['给她更多独处空间', '用零食引导而非强迫', '不要过度拥抱']
    }
  },

  onStartTest() {
    this.setData({
      step: 'testing',
      currentQuestionIndex: 0,
      answers: []
    })
  },

  onSelectOption(e) {
    const value = e.currentTarget.dataset.value
    const { currentQuestionIndex, answers } = this.data
    answers[currentQuestionIndex] = value
    this.setData({ answers })
  },

  onNextQuestion() {
    const { currentQuestionIndex, questions } = this.data
    if (currentQuestionIndex < questions.length - 1) {
      this.setData({ currentQuestionIndex: currentQuestionIndex + 1 })
    }
  },

  onPrevQuestion() {
    const { currentQuestionIndex } = this.data
    if (currentQuestionIndex > 0) {
      this.setData({ currentQuestionIndex: currentQuestionIndex - 1 })
    }
  },

  onSubmit() {
    const { answers, questions } = this.data
    if (answers.length < questions.length || answers.some(a => !a)) {
      wx.showToast({ title: '请完成所有题目', icon: 'none' })
      return
    }

    // 简单计算MBTI类型（实际应由后端DeepSeek分析）
    const type = answers.join('')
    const resultLabels = {
      'IE': ['神秘小天使', '探险小勇士', '温柔小甜心', '独立小女王'],
      'SN': ['好奇宝宝', '专注小达人', '创意小天才', '稳重小管家'],
      'TF': ['理性小科学家', '感性小艺术家', '实用小能手', '浪漫小诗人'],
      'JP': ['计划小达人', '随性小玩家', '有序小秘书', '自在小流浪者']
    }

    // TODO: 调用后端 API 获取 DeepSeek 分析结果
    wx.showToast({ title: '分析中...', icon: 'loading' })
    setTimeout(() => {
      this.setData({
        step: 'result',
        mbtiResult: this.data.mbtiResult
      })
    }, 1500)
  },

  onReTest() {
    this.setData({
      step: 'start',
      currentQuestionIndex: 0,
      answers: []
    })
  }
})