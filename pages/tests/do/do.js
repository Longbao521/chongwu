// do.js
const { TEST_QUESTIONS } = require('../../../utils/testQuestions.js')

Page({
  data: {
    type: '',
    testName: '',
    questions: [],
    currentIndex: 0,
    currentQuestion: {},
    selectedIndex: null,
    answers: [],
    progress: 0,
    isLast: false,
    letters: ['A', 'B', 'C', 'D']
  },

  onLoad(options) {
    const { type, count } = options
    const testData = TEST_QUESTIONS[type] || TEST_QUESTIONS.pastlife
    const questions = testData.questions.slice(0, parseInt(count) || 5)

    this.setData({
      type,
      testName: testData.name,
      questions,
      currentQuestion: questions[0] || {},
      progress: (1 / questions.length) * 100,
      isLast: questions.length <= 1
    })
  },

  onOptionSelect(e) {
    const index = e.currentTarget.dataset.index
    this.setData({ selectedIndex: index })
  },

  onNext() {
    const { currentIndex, questions, selectedIndex, answers } = this.data

    if (selectedIndex === null) return

    // 保存答案
    const selectedOption = questions[currentIndex].options[selectedIndex]
    answers.push({
      questionId: questions[currentIndex].id,
      score: selectedOption.score
    })

    // 计算当前进度
    const newIndex = currentIndex + 1
    const progress = ((newIndex + 1) / questions.length) * 100
    const isLast = newIndex >= questions.length - 1

    // 如果是最后一题，跳转到结果页
    if (newIndex >= questions.length) {
      const totalScore = answers.reduce((sum, a) => sum + a.score, 0)
      const maxScore = questions.length * 4
      const percentage = Math.round((totalScore / maxScore) * 100)

      wx.navigateTo({
        url: `/pages/tests/report/report?type=${this.data.type}&score=${percentage}&total=${questions.length}`
      })
      return
    }

    // 下一题
    this.setData({
      currentIndex: newIndex,
      currentQuestion: questions[newIndex],
      selectedIndex: null,
      answers,
      progress,
      isLast
    })
  }
})