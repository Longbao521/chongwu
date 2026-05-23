// chat.js
const storage = require('../../utils/storage.js')

// 快捷问题回复
const QUICK_REPLIES = {
  '今日运势详解': (pet) => {
    const fortune = pet ? storage.getTodayFortune(pet.id) : null
    if (fortune) {
      return `今日${pet.name}的运势如下：\n\n🌟 喵星指数：${'⭐'.repeat(fortune.star_rating)}\n💫 心情：${fortune.mood}\n📌 关键词：${fortune.keywords.join('、')}\n🎨 幸运色：${fortune.lucky_color && fortune.lucky_color.name || '神秘色'}\n🔢 幸运数字：${fortune.lucky_number}\n🎁 幸运物品：${fortune.lucky_item}\n\n${fortune.fortune_text}`
    }
    return '今日运势请查看首页的运势卡片哦～每天08:00更新，包含心情、星级、幸运元素等详细解读！'
  },
  '猫咪最近有什么变化': (pet) => {
    if (!pet) return '建议记录每日心情，可以发现性格趋势！点击首页的猫咪日记，记录猫咪的日常状态，AI会帮你分析行为模式～'
    const diaries = storage.getDiaries(pet.id)
    if (diaries.length >= 3) {
      const moodCounts = {}
      diaries.slice(0, 7).forEach(d => {
        const mood = d.mood && d.mood.split(' ')[0] || '😊'
        moodCounts[mood] = (moodCounts[mood] || 0) + 1
      })
      const dominantMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]
      const moodNames = { '😊': '开心', '😌': '平静', '😴': '慵懒', '😼': '调皮', '😾': '生气', '🥺': '委屈' }
      return `根据最近${Math.min(diaries.length, 7)}天的日记记录，${pet.name}最常表现出「${moodNames[dominantMood[0]] || '开心'}」的状态！这说明${dominantMood[0] === '😊' ? '它最近心情很不错～' : dominantMood[0] === '😴' ? '它比较享受安静的生活' : '它有自己的小情绪哦～'}`
    }
    return `${pet && pet.name || '猫咪'}最近记录了${diaries.length}篇日记，继续记录可以发现更多性格趋势哦～`
  },
  '帮我抽一张塔罗牌': () => '好的！请前往塔罗页面体验三牌阵占卜～点击首页的"猫咪塔罗"入口，选择主题后抽取三张牌，我会为你详细解读过去、现在和未来的运势走向！'
}

// 基于关键词的智能回复
const KEYWORD_REPLIES = {
  '名字': (pet) => pet ? `我的名字是${pet.name}哦～是主人给我起的！` : '还没有添加宠物呢～',
  '生日': (pet) => pet && pet.birthday ? `${pet.name}的生日是${pet.birthday}，已经陪伴主人很久啦～` : '还没设置生日信息',
  '心情': (pet) => {
    const fortune = pet ? storage.getTodayFortune(pet.id) : null
    return fortune ? `${pet.name}今天心情是「${fortune.mood}」喵～` : '让主人看看今天的运势卡片吧～'
  },
  '喜欢': (pet) => pet && pet.personality_tags && pet.personality_tags.length ? `${pet.name}喜欢：${pet.personality_tags.join('、')}` : `${pet && pet.name || '小猫咪'}最喜欢的就是主人啦～`,
  '吃什么': () => '猫咪需要均衡的营养哦～建议以猫粮为主，适量补充罐头和猫条，偶尔可以给点猫草帮助化毛～',
  '睡觉': () => '猫咪每天需要12-16小时的睡眠，这是正常的！它们喜欢在温暖的地方打盹，比如阳光角落或者柔软的垫子上～',
  '洗澡': () => '猫咪本身很爱干净，通常不需要频繁洗澡。每月或每季度洗一次就够了，使用专门的猫咪洗护产品更重要哦～',
  '疫苗': () => '猫咪需要定期接种疫苗来预防疾病。建议咨询宠物医生，根据猫咪年龄和健康状况制定疫苗计划～',
  '绝育': () => '绝育可以减少猫咪患生殖系统疾病的风险，也能避免一些行为问题。建议在猫咪6-8个月大时进行，具体咨询兽医～',
  '抓': (pet) => pet ? `${pet.name}抓家具可能是在磨爪子或者标记领地。建议准备猫抓板，并定期修剪指甲～` : '猫咪抓东西是在磨爪子，准备猫抓板可以有效改善～',
  '叫': () => '猫咪喵喵叫有很多含义：饿了、想玩、想撒娇或者只是打个招呼。多观察它的叫声和表情，就能读懂它的需求啦～',
  '咬': () => '猫咪咬人可能是玩耍行为或者表示不满。如果是轻轻咬，通常是在表达亲近；但如果是用力咬，可能是在警告你～',
  '蹭': (pet) => pet ? `${pet.name}蹭你是为了在你身上留下气味，这是猫咪表达爱意的方式！它们的脸颊和下巴有气味腺，蹭一蹭就是在说"你是我的"～` : '猫咪蹭你是为了在你身上留下气味，表达信任和亲昵～'
}

const DEFAULT_REPLIES = [
  '主人说的对～喵喵永远支持你！有什么想问的尽管说哦～',
  '嗯嗯，我听到了～让我想想...这个问题很有意思呢！',
  '作为一只智慧的猫咪，我认为这个问题需要慢慢体会...',
  '喵喵不懂，但喵喵觉得很棒！继续说下去～',
  '这个问题嘛...让本喵掐指一算...嗯，有点意思！',
  '这个问题很有深度呢～本喵建议主人多观察猫咪的日常行为，会发现更多有趣的事哦～',
  '喵～这个问题让${pet && pet.name || '小猫咪'}来回答的话，大概会说"要看心情"吧～'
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
    this.addWelcomeMessage()
  },

  onShow() {
    this.loadMessages()
  },

  addWelcomeMessage() {
    const pet = getApp().getCurrentPet()
    const messages = storage.getChatMessages()
    if (messages.length === 0) {
      const welcome = {
        id: Date.now(),
        role: 'assistant',
        content: `欢迎来到问答助手！我是${pet && pet.name || '小猫咪'}的守护精灵～\n\n可以问我：\n• 今日运势详解\n• 猫咪最近的变化\n• 塔罗占卜\n• 猫咪养护问题\n\n有什么想聊的呢？`
      }
      storage.addChatMessage(welcome)
      this.setData({ messages: [welcome] })
    }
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
    storage.addChatMessage(userMessage)

    setTimeout(() => {
      this.generateReply(inputText.trim())
    }, 800 + Math.random() * 800)
  },

  onQuickQuestion(e) {
    const question = e.currentTarget.dataset.question
    this.setData({ inputText: question })
    this.onSend()
  },

  generateReply(message) {
    const pet = getApp().getCurrentPet()
    let reply = ''

    // 优先检查快捷问题
    for (const key in QUICK_REPLIES) {
      if (message.includes(key)) {
        reply = typeof QUICK_REPLIES[key] === 'function' ? QUICK_REPLIES[key](pet) : QUICK_REPLIES[key]
        break
      }
    }

    // 检查关键词回复
    if (!reply) {
      for (const keyword in KEYWORD_REPLIES) {
        if (message.includes(keyword)) {
          reply = typeof KEYWORD_REPLIES[keyword] === 'function' ? KEYWORD_REPLIES[keyword](pet) : KEYWORD_REPLIES[keyword]
          break
        }
      }
    }

    // 问候类回复
    if (!reply) {
      if (/你好|嗨|hi|hello/i.test(message)) {
        reply = `你好呀～我是${pet && pet.name || '小猫咪'}的守护精灵！今天想聊些什么呢？`
      } else if (/谢谢|感谢/i.test(message)) {
        reply = '不客气喵～为主人服务是本喵的荣幸！'
      } else if (/再见|拜拜|bye/i.test(message)) {
        reply = '下次再见啦～有需要随时召唤本喵哦！'
      }
    }

    // 默认回复
    if (!reply) {
      const defaultIdx = Math.floor(Math.random() * DEFAULT_REPLIES.length)
      reply = DEFAULT_REPLIES[defaultIdx].replace('${pet && pet.name || \'小猫咪\'}', pet && pet.name || '小猫咪')
    }

    const aiMessage = {
      id: Date.now(),
      role: 'assistant',
      content: reply
    }

    this.setData({
      messages: [...this.data.messages, aiMessage],
      typing: false
    })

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
          this.addWelcomeMessage()
        }
      }
    })
  },

  onClose() {
    wx.navigateBack()
  }
})