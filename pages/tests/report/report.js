// report.js
const { TEST_QUESTIONS } = require('../../../utils/testQuestions.js')
const storage = require('../../../utils/storage.js')
const shareCard = require('../../../utils/shareCard.js')

// 测试类型对应的分析结果
const TEST_RESULTS = {
  pastlife: {
    titles: {
      high: '皇室贵族喵',
      mid: '森林冒险家',
      low: '神秘占卜师'
    },
    descs: {
      high: '你的猫咪拥有高贵皇室血统的基因，天生具有优雅从容的气质，走到哪都是焦点！',
      mid: '你的猫咪来自森林部落，天生好奇勇敢，喜欢探索未知的世界！',
      low: '你的猫咪前世是一位神秘的占卜师，拥有预知未来的神秘力量！'
    },
    traits: ['优雅', '神秘', '高贵', '独立', '好奇', '勇敢', '忠诚', '粘人'],
    analysisTemplates: {
      high: '你的猫咪展现出强烈的皇室气质，它对环境的要求很高，喜欢精致的生活。它有着与生俱来的优雅气质，举手投足间尽显贵族风范。这样的猫咪需要主人给予更多的关注和高质量的生活。',
      mid: '你的猫咪充满冒险精神，好奇心强，喜欢探索新事物。它精力充沛，喜欢户外活动。这样的猫咪需要主人陪伴它玩耍，给予它足够的探索空间。',
      low: '你的猫咪拥有神秘的气质，它安静、独立，喜欢思考。这样的猫咪往往有着超乎寻常的直觉，能够感知主人的情绪变化。它需要独立的空间，但也会在需要时主动寻求主人的陪伴。'
    }
  },
  fate: {
    titles: {
      high: '心有灵犀',
      mid: '默契十足',
      low: '缘分初现'
    },
    descs: {
      high: '你和猫咪的缘分简直是天作之合！你们之间有着超强的默契，一个眼神就能懂对方。',
      mid: '你们的关系正在稳步发展，已经建立了良好的默契，继续保持这份缘分吧！',
      low: '虽然相处时间还不长，但缘分已经悄然种下，继续培养感情吧！'
    },
    traits: ['心有灵犀', '默契', '温馨', '依赖', '信任', '陪伴', '守护', '感动'],
    analysisTemplates: {
      high: '你和猫咪之间的缘分指数高达90%以上！你们仿佛天生一对，彼此间的理解和默契已经达到了令人羡慕的程度。这种深厚的羁绊让你们成为彼此生活中最重要的一部分。',
      mid: '你和猫咪已经建立了不错的相处模式，缘分指数在60%以上。虽然还有提升空间，但你们的关系正在朝着更好的方向发展。继续保持用心的陪伴吧！',
      low: '你和猫咪的缘分指数目前在40%以上，属于"缘分初现"阶段。这个阶段的你们还需要更多的时间来培养感情。建议多花时间陪伴，增加互动。'
    }
  },
  hidden: {
    titles: {
      high: '傲娇小公主',
      mid: '好奇小勇士',
      low: '安静思考者'
    },
    descs: {
      high: '你的猫咪是个典型的傲娇小公主，嘴上说不要，身体却很诚实！',
      mid: '你的猫咪是个勇敢的好奇宝宝，什么都想尝试一下！',
      low: '你的猫咪是个安静的思考者，总是在默默观察这个世界。'
    },
    traits: ['傲娇', '高冷', '勇敢', '好奇', '独立', '粘人', '活泼', '温柔'],
    analysisTemplates: {
      high: '你的猫咪展现出典型的傲娇特质！它表面上看起来高冷独立，但内心其实非常渴望主人的关注。当它假装不在意地蹭你腿的时候，其实是在说"我爱你"哦！',
      mid: '你的猫咪是个天生的冒险家！它对世界充满好奇，总是想探索未知的领域。这样的猫咪需要主人提供更多的刺激和玩具来满足它的探索欲。',
      low: '你的猫咪是个深沉的思考者。它安静、敏感，有着丰富的内心世界。这样的猫咪往往能感知到主人情绪的细微变化，在你需要安慰的时候会默默陪在你身边。'
    }
  },
  weekly: {
    titles: {
      high: '春日活力王',
      mid: '春日小太阳',
      low: '春日慵懒猫'
    },
    descs: {
      high: '你的猫咪充满春日活力，是这个春天最靓的崽！',
      mid: '你的猫咪像春日暖阳，温暖又舒适！',
      low: '你的猫咪享受春日的慵懒时光，岁月静好。'
    },
    traits: ['活力', '温暖', '慵懒', '阳光', '舒适', '惬意', '放松', '愉悦'],
    analysisTemplates: {
      high: '春天是你的猫咪展现活力的最佳时节！它精力充沛，喜欢在阳光下奔跑跳跃。这样的猫咪需要更多的运动和互动来消耗能量，建议多准备一些户外活动。',
      mid: '你的猫咪是春日里的一抹暖阳，它的存在就让家里充满温馨。这种恰到好处的活力让主人和猫咪都能享受舒适的相处时光。',
      low: '春天对您的猫咪来说是一个适合犯困的季节。它喜欢在温暖的地方打盹，享受悠闲的时光。这种慵懒其实是猫咪感到幸福和满足的表现。'
    }
  }
}

Page({
  data: {
    type: 'pastlife',
    testName: '测试',
    score: 0,
    resultTitle: '',
    resultDesc: '',
    analysis: '',
    traits: []
  },

  onLoad(options) {
    const { type, score } = options
    const scoreNum = parseInt(score) || 50
    const testData = TEST_QUESTIONS[type] || TEST_QUESTIONS.pastlife
    const testResults = TEST_RESULTS[type] || TEST_RESULTS.pastlife

    // 根据分数决定结果
    let resultTitle, resultDesc, analysis, traits

    if (scoreNum >= 75) {
      resultTitle = testResults.titles.high
      resultDesc = testResults.descs.high
      analysis = testResults.analysisTemplates.high
    } else if (scoreNum >= 50) {
      resultTitle = testResults.titles.mid
      resultDesc = testResults.descs.mid
      analysis = testResults.analysisTemplates.mid
    } else {
      resultTitle = testResults.titles.low
      resultDesc = testResults.descs.low
      analysis = testResults.analysisTemplates.low
    }

    // 随机选3个特质标签
    const shuffledTraits = [...testResults.traits].sort(() => Math.random() - 0.5)
    const selectedTraits = shuffledTraits.slice(0, 3)

    this.setData({
      type,
      testName: testData.name,
      score: scoreNum,
      resultTitle,
      resultDesc,
      analysis,
      traits: selectedTraits
    })

    // 保存测试结果
    this.saveResult(type, testData.name, scoreNum, resultTitle, analysis)
  },

  saveResult(type, name, score, title, content) {
    const app = getApp()
    const pet = app.getCurrentPet()
    if (!pet) return

    storage.addTestResult({
      pet_id: pet.id,
      test_type: type,
      result_title: title,
      result_content: content
    })
  },

  onShare() {
    const { score, testName, resultTitle, resultDesc } = this.data
    const app = getApp()
    const pet = app.getCurrentPet() || { name: '猫咪', species: 'cat' }

    wx.showLoading({ title: '生成分享图片...' })

    // 简化版分享卡片生成
    const ctx = wx.createCanvasContext('shareCanvas')
    const width = 375
    const height = 500

    // 背景
    const gradient = ctx.createLinearGradient(0, 0, width, height)
    gradient.addColorStop(0, '#667eea')
    gradient.addColorStop(1, '#764ba2')
    ctx.setFillStyle(gradient)
    ctx.fillRect(0, 0, width, height)

    // 装饰圆
    ctx.setFillStyle('rgba(255,255,255,0.1)')
    ctx.beginPath()
    ctx.arc(width - 30, 80, 80, 0, Math.PI * 2)
    ctx.fill()

    // 标题
    ctx.setFillStyle('#fff')
    ctx.setFontSize(24)
    ctx.setTextAlign('center')
    ctx.fillText(testName, width / 2, 60)

    // 分数
    ctx.setFontSize(100)
    ctx.fillText(score, width / 2, 200)

    ctx.setFontSize(24)
    ctx.fillText('缘分指数', width / 2, 250)

    // 结果
    ctx.setFontSize(32)
    ctx.fillText(resultTitle, width / 2, 320)

    ctx.setFontSize(20)
    ctx.setFillStyle('rgba(255,255,255,0.8)')
    ctx.fillText(resultDesc.substring(0, 30) + '...', width / 2, 370)

    // 底部
    ctx.setFontSize(14)
    ctx.setFillStyle('rgba(255,255,255,0.5)')
    ctx.fillText('宠物智能助手', width / 2, height - 30)

    ctx.draw(true, () => {
      wx.canvasToTempFilePath({
        canvasId: 'shareCanvas',
        success: res => {
          wx.hideLoading()
          wx.previewImage({
            urls: [res.tempFilePath],
            success: () => {
              wx.showModal({
                title: '分享图片',
                content: '图片已生成，长按保存分享',
                showCancel: false
              })
            }
          })
        },
        fail: err => {
          wx.hideLoading()
          wx.showToast({ title: '生成失败', icon: 'none' })
        }
      })
    })
  },

  onAgain() {
    wx.navigateBack()
  },

  onBack() {
    wx.navigateBack()
  }
})