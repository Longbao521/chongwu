const storage = require('../../utils/storage.js')
const petMbti = require('../../utils/petMbti.js')

const PET_TYPES = [
  { label: '猫猫', value: 'cat' },
  { label: '狗狗', value: 'dog' }
]

const QUIZ_LEVELS = [
  { label: '快速 8 题', value: 8 },
  { label: '标准 12 题', value: 12 },
  { label: '完整 20 题', value: 20 }
]

Page({
  data: {
    step: 'start',
    petInfo: null,
    petTypes: PET_TYPES,
    petTypeIndex: 0,
    quizLevels: QUIZ_LEVELS,
    quizLevelIndex: 0,
    currentQuestionIndex: 0,
    currentQuestion: null,
    currentAnswer: '',
    questions: [],
    answers: {},
    answeredCount: 0,
    progress: 0,
    mbtiResult: null
  },

  onLoad() {
    this.loadPetContext()
  },

  onShow() {
    this.loadPetContext()
  },

  loadPetContext() {
    const app = getApp()
    app.refreshGlobalData()
    const pet = app.getCurrentPet()
    const petTypeIndex = pet && pet.species === 'dog' ? 1 : this.data.petTypeIndex
    const petInfo = pet ? {
      id: pet.id,
      name: pet.name,
      species: pet.species,
      speciesText: pet.species === 'dog' ? '狗狗' : '猫猫',
      breed: pet.breed || '',
      avatar: pet.avatar || '',
      mbtiType: pet.mbti_type || ''
    } : null

    this.setData({ petInfo, petTypeIndex })
  },

  onPetTypeChange(e) {
    this.setData({ petTypeIndex: Number(e.detail.value) })
  },

  onQuizLevelChange(e) {
    this.setData({ quizLevelIndex: Number(e.detail.value) })
  },

  onStartTest() {
    const petType = PET_TYPES[this.data.petTypeIndex].value
    const count = QUIZ_LEVELS[this.data.quizLevelIndex].value
    const questions = petMbti.getQuestions(petType, count)

    this.setData({
      step: 'testing',
      currentQuestionIndex: 0,
      currentQuestion: questions[0],
      currentAnswer: '',
      questions,
      answers: {},
      answeredCount: 0,
      progress: 0,
      mbtiResult: null
    })
  },

  onSelectOption(e) {
    const choice = e.currentTarget.dataset.choice
    const question = this.data.questions[this.data.currentQuestionIndex]
    const answers = {
      ...this.data.answers,
      [question.id]: choice
    }
    const answeredCount = Object.keys(answers).length
    const progress = Math.round((answeredCount / this.data.questions.length) * 100)

    this.setData({ answers, answeredCount, progress, currentAnswer: choice })
  },

  onNextQuestion() {
    const { currentQuestionIndex, questions } = this.data
    const question = questions[currentQuestionIndex]
    if (!this.data.answers[question.id]) {
      wx.showToast({ title: '先选择一个答案', icon: 'none' })
      return
    }

    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1
      this.setData({
        currentQuestionIndex: nextIndex,
        currentQuestion: questions[nextIndex],
        currentAnswer: this.data.answers[questions[nextIndex].id] || ''
      })
      return
    }

    this.onSubmit()
  },

  onPrevQuestion() {
    const { currentQuestionIndex } = this.data
    if (currentQuestionIndex > 0) {
      const prevIndex = currentQuestionIndex - 1
      const prevQuestion = this.data.questions[prevIndex]
      this.setData({
        currentQuestionIndex: prevIndex,
        currentQuestion: prevQuestion,
        currentAnswer: this.data.answers[prevQuestion.id] || ''
      })
    }
  },

  onSubmit() {
    const { answers, questions } = this.data
    if (Object.keys(answers).length < questions.length) {
      wx.showToast({ title: '请完成所有题目', icon: 'none' })
      return
    }

    const petType = PET_TYPES[this.data.petTypeIndex].value
    const pet = getApp().getCurrentPet()
    const petName = pet ? pet.name : ''
    const report = petMbti.buildReport(petType, petName, questions, answers)
    const resultImage = report.hasTie ? '' : `/assets/mbti/${petType}/${report.type}.png`

    this.setData({
      step: 'result',
      mbtiResult: {
        ...report,
        image: resultImage
      }
    })

    if (pet) {
      storage.addTestResult({
        pet_id: pet.id,
        type: 'pet-mbti',
        title: '宠物 MBTI',
        result_title: report.title,
        result_content: report.portrait,
        result_type: report.type,
        result_label: report.alias,
        summary: report.core,
        report_text: report.portrait,
        dimensions: report.dimensions,
        answers
      })

      if (!report.hasTie) {
        storage.updatePet(pet.id, { mbti_type: report.type })
        getApp().refreshGlobalData()
      }
    }
  },

  onReTest() {
    this.setData({
      step: 'start',
      currentQuestionIndex: 0,
      currentQuestion: null,
      currentAnswer: '',
      questions: [],
      answers: {},
      answeredCount: 0,
      progress: 0,
      mbtiResult: null
    })
  }
})
