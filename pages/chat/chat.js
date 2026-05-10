// chat.js
const storage = require('../../utils/storage.js')

// Mock回复
const QUICK_REPLIES = {
  '今日运势详解': '今日运势请查看首页的运势卡片哦～每天08:00更新，包含心情、星级、幸运元素等详细解读！',
  '猫咪最近有什么变化': '建议记录每日心情，可以发现性格趋势！点击首页的猫咪日记，记录猫咪的日常状态，AI会帮你分析行为模式～',
  '帮我抽一张塔罗牌': '好的！请前往塔罗页面体验三牌阵占卜～点击首页的"猫咪塔罗"入口，选择主题后抽取三张牌，我会为你详细解读过去、现在和未来的运势走向！'
}

const DEFAULT_REPLIES = [
  '主人说的对～喵喵永远支持你！有什么想问的尽管说哦～',
  '嗯嗯，我听到了～让我想想...这个问题很有意思呢！',
  '作为一只智慧的猫咪，我认为这个问题需要慢慢体会...',
  '喵喵不懂，但喵喵觉得很棒！继续说下去～',
  '这个问题嘛...让本喵掐指一算...嗯，有点意思！'
]

Page({
  data: {
    messages: [],
    inputText: '',
    typing: false,
    scrollTop: 0,
    quickQuestions: [
      '今日运势详解',
      '猫咪最近有什么变化',
      '帮我抽一张塔罗牌'
    ]
  },

  onLoad() {
    this.loadMessages()
  },

  onShow() {
    this.loadMessages()
  },

  loadMessages() {
    const messages = storage.getChatMessages()
    this.setData({ messages })
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value })
  },

  onSend() {
    const { inputText, messages } = this.data
    if (!inputText.trim()) return

    // 添加用户消息
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputText.trim()
    }

    this.setData({
      messages: [...messages, userMessage],
      inputText: '',
      typing: true
    })

    this.scrollToBottom()

    // 保存用户消息
    storage.addChatMessage(userMessage)

    // 模拟AI回复
    setTimeout(() => {
      this.generateReply(inputText.trim())
    }, 1000 + Math.random() * 1000)
  },

  onQuickQuestion(e) {
    const question = e.currentTarget.dataset.question
    this.setData({ inputText: question })
    this.onSend()
  },

  generateReply(message) {
    let reply = ''

    // 检查快捷问题
    for (const key in QUICK_REPLIES) {
      if (message.includes(key)) {
        reply = QUICK_REPLIES[key]
        break
      }
    }

    // 如果没有匹配，返回默认回复
    if (!reply) {
      reply = DEFAULT_REPLIES[Math.floor(Math.random() * DEFAULT_REPLIES.length)]
    }

    const aiMessage = {
      id: Date.now(),
      role: 'assistant',
      content: reply
    }

    const messages = [...this.data.messages, aiMessage]
    this.setData({
      messages,
      typing: false
    })

    // 保存AI消息
    storage.addChatMessage(aiMessage)

    this.scrollToBottom()
  },

  scrollToBottom() {
    const length = this.data.messages.length
    this.setData({ scrollTop: length * 1000 })
  },

  onClear() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有聊天记录吗？',
      success: res => {
        if (res.confirm) {
          storage.clearChatMessages()
          this.setData({ messages: [] })
        }
      }
    })
  },

  onClose() {
    wx.navigateBack()
  },

  onScrollTop() {
    // 可以加载更多历史消息
  }
})