/**
 * 分享卡片生成工具
 * 使用 Canvas 绘制分享图片
 */

// 绘制圆角矩形（兼容性方法）
function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
  ctx.fill()
}

// 生成运势分享卡片
function generateFortuneCard(fortune, pet, callback) {
  const width = 375
  const height = 550

  const ctx = wx.createCanvasContext('shareCanvas')

  // 背景渐变
  const gradient = ctx.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, '#667eea')
  gradient.addColorStop(1, '#764ba2')
  ctx.setFillStyle(gradient)
  ctx.fillRect(0, 0, width, height)

  // 顶部装饰圆
  ctx.setFillStyle('rgba(255,255,255,0.1)')
  ctx.beginPath()
  ctx.arc(width - 50, 80, 100, 0, Math.PI * 2)
  ctx.fill()

  // 底部装饰圆
  ctx.setFillStyle('rgba(255,255,255,0.1)')
  ctx.beginPath()
  ctx.arc(50, height - 80, 80, 0, Math.PI * 2)
  ctx.fill()

  // 标题
  ctx.setFillStyle('#fff')
  ctx.setFontSize(24)
  ctx.setTextAlign('center')
  ctx.fillText('今日运势', width / 2, 50)

  // 猫咪头像区域
  ctx.setFillStyle('rgba(255,255,255,0.2)')
  ctx.beginPath()
  ctx.arc(width / 2, 120, 50, 0, Math.PI * 2)
  ctx.fill()

  ctx.setFillStyle('#fff')
  ctx.setFontSize(48)
  ctx.fillText(pet.species === 'cat' ? '🐱' : '🐶', width / 2, 135)

  // 猫咪名字
  ctx.setFontSize(28)
  ctx.fillText(pet.name, width / 2, 195)

  // 心情
  const moodEmojis = {
    '开心': '😊', '慵懒': '😴', '调皮': '😼', '神秘': '🔮',
    '高冷': '😤', '黏人': '❤️', '好奇': '🤔', '傲娇': '👑'
  }
  ctx.setFontSize(20)
  ctx.fillText('今日心情：' + (moodEmojis[fortune.mood] || '😊') + ' ' + fortune.mood, width / 2, 235)

  // 星级
  let stars = ''
  for (let i = 0; i < 5; i++) {
    stars += i < fortune.star_rating ? '⭐' : '☆'
  }
  ctx.setFontSize(24)
  ctx.fillText(stars, width / 2, 275)

  // 幸运元素
  ctx.setFillStyle('rgba(255,255,255,0.8)')
  ctx.setFontSize(16)
  const luckyY = 320
  ctx.fillText('幸运色：' + fortune.lucky_color.name, width / 2 - 80, luckyY)
  ctx.fillText('幸运数字：' + fortune.lucky_number, width / 2 + 80, luckyY)
  ctx.fillText('幸运物品：' + fortune.lucky_item, width / 2, luckyY + 30)

  // 关键词标签
  const keywords = fortune.keywords || []
  let keywordX = width / 2 - (keywords.length * 60) / 2
  keywords.forEach((kw, i) => {
    ctx.setFillStyle('rgba(255,255,255,0.3)')
    const kwWidth = 55
    const kwHeight = 28
    const kwX = keywordX + i * 65
    drawRoundedRect(ctx, kwX, luckyY + 55, kwWidth, kwHeight, 14)
    ctx.setFillStyle('#fff')
    ctx.setFontSize(12)
    ctx.fillText(kw, kwX + kwWidth / 2, luckyY + 75)
  })

  // 运势语
  ctx.setFillStyle('#fff')
  ctx.setFontSize(18)
  ctx.fillText(fortune.fortune_text, width / 2, luckyY + 120)

  // 底部小程序码提示
  ctx.setFillStyle('rgba(255,255,255,0.5)')
  ctx.setFontSize(12)
  ctx.fillText('宠物智能助手', width / 2, height - 30)

  ctx.draw(true, () => {
    wx.canvasToTempFilePath({
      canvasId: 'shareCanvas',
      success: res => {
        callback && callback(res.tempFilePath)
      },
      fail: err => {
        console.error('生成分享卡片失败', err)
        callback && callback(null)
      }
    })
  })
}

// 生成塔罗分享卡片
function generateTarotCard(reading, pet, callback) {
  const width = 375
  const height = 600

  const ctx = wx.createCanvasContext('shareCanvas')

  // 背景
  const gradient = ctx.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, '#1a1a2e')
  gradient.addColorStop(1, '#16213e')
  ctx.setFillStyle(gradient)
  ctx.fillRect(0, 0, width, height)

  // 标题
  ctx.setFillStyle('#ffd700')
  ctx.setFontSize(28)
  ctx.setTextAlign('center')
  ctx.fillText('✨ 猫咪塔罗 ✨', width / 2, 50)

  // 主题
  ctx.setFillStyle('rgba(255,255,255,0.7)')
  ctx.setFontSize(16)
  const themeNames = {
    'love': '感情运势', 'career': '事业运势', 'health': '健康运势',
    'fortune': '财运', 'overall': '今日总运'
  }
  ctx.fillText(themeNames[reading.theme] || '综合运势', width / 2, 85)

  // 三张牌
  const cardWidth = 90
  const cardHeight = 140
  const cardY = 120
  const positions = ['过去', '现在', '未来']

  reading.cards.forEach((card, i) => {
    const cardX = width / 2 - (cardWidth * 1.5) + i * (cardWidth + 15)

    // 牌背面
    ctx.setFillStyle('rgba(102, 126, 234, 0.5)')
    drawRoundedRect(ctx, cardX, cardY, cardWidth, cardHeight, 10)

    // 牌内容
    ctx.setFillStyle('#ffd700')
    ctx.setFontSize(40)
    ctx.fillText(card.emoji, cardX + cardWidth / 2, cardY + 55)

    ctx.setFillStyle('#fff')
    ctx.setFontSize(14)
    ctx.fillText(card.card_name, cardX + cardWidth / 2, cardY + 90)

    // 位置标签
    ctx.setFillStyle('rgba(255,255,255,0.5)')
    ctx.setFontSize(12)
    ctx.fillText(positions[i], cardX + cardWidth / 2, cardY + 115)

    // 牌连接线
    if (i < 2) {
      ctx.setStrokeStyle('rgba(255,215,0,0.3)')
      ctx.setLineWidth(1)
      ctx.beginPath()
      ctx.moveTo(cardX + cardWidth, cardY + cardHeight / 2)
      ctx.lineTo(cardX + cardWidth + 15, cardY + cardHeight / 2)
      ctx.stroke()
    }
  })

  // AI解读标题
  ctx.setFillStyle('#ffd700')
  ctx.setFontSize(16)
  ctx.fillText('运势解读', width / 2, 300)

  // 解读内容
  ctx.setFillStyle('rgba(255,255,255,0.9)')
  ctx.setFontSize(14)
  ctx.setTextAlign('left')

  const lines = reading.ai_interpretation.split('\n')
  let lineY = 330
  lines.forEach(line => {
    if (line.trim()) {
      ctx.fillText(line, 30, lineY)
      lineY += 24
    }
  })

  // 底部
  ctx.setTextAlign('center')
  ctx.setFillStyle('rgba(255,255,255,0.5)')
  ctx.setFontSize(12)
  ctx.fillText('宠物智能助手', width / 2, height - 30)

  ctx.draw(true, () => {
    wx.canvasToTempFilePath({
      canvasId: 'shareCanvas',
      success: res => {
        callback && callback(res.tempFilePath)
      },
      fail: err => {
        console.error('生成塔罗分享卡片失败', err)
        callback && callback(null)
      }
    })
  })
}

// 分享卡片到朋友
function shareToFriend(tempFilePath, title, callback) {
  wx.showShareMenu({
    withShareTicket: true,
    menus: ['shareAppMessage', 'shareTimeline']
  })

  if (tempFilePath) {
    wx.saveImageToPhotosAlbum({
      filePath: tempFilePath,
      success: () => {
        wx.showToast({ title: '图片已保存', icon: 'success' })
        callback && callback(true)
      },
      fail: err => {
        console.error('保存图片失败', err)
        wx.showToast({ title: '保存失败', icon: 'none' })
        callback && callback(false)
      }
    })
  }
}

module.exports = {
  generateFortuneCard,
  generateTarotCard,
  shareToFriend
}