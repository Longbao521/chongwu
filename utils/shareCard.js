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

function measureCanvasText(ctx, text, fallbackSize) {
  if (ctx.measureText) {
    try {
      return ctx.measureText(text).width
    } catch (e) {
      return String(text).length * fallbackSize
    }
  }
  return String(text).length * fallbackSize
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines, fontSize) {
  const content = String(text || '').replace(/\n+/g, ' ').trim()
  const chars = content.split('')
  const lines = []
  let currentLine = ''

  chars.forEach(char => {
    const nextLine = currentLine + char
    if (measureCanvasText(ctx, nextLine, fontSize) > maxWidth && currentLine) {
      lines.push(currentLine)
      currentLine = char
    } else {
      currentLine = nextLine
    }
  })

  if (currentLine) {
    lines.push(currentLine)
  }

  const visibleLines = lines.slice(0, maxLines)
  if (lines.length > maxLines && visibleLines.length) {
    visibleLines[visibleLines.length - 1] = visibleLines[visibleLines.length - 1].slice(0, -1) + '…'
  }

  visibleLines.forEach((line, index) => {
    ctx.fillText(line, x, y + index * lineHeight)
  })

  return y + visibleLines.length * lineHeight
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

  const petName = pet && pet.name ? pet.name : '毛孩子'
  const themeName = reading.themeName || {
    love: '关系能量',
    career: '成长动能',
    health: '身心状态',
    fortune: '小鱼干运',
    overall: '今日总运'
  }[reading.theme] || '今日总运'

  // 背景
  const gradient = ctx.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, '#0b0912')
  gradient.addColorStop(0.56, '#17111c')
  gradient.addColorStop(1, '#09080f')
  ctx.setFillStyle(gradient)
  ctx.fillRect(0, 0, width, height)

  ctx.setFillStyle('rgba(227,180,93,0.16)')
  ctx.beginPath()
  ctx.arc(310, 78, 112, 0, Math.PI * 2)
  ctx.fill()

  ctx.setFillStyle('rgba(111,189,169,0.12)')
  ctx.beginPath()
  ctx.arc(54, 540, 90, 0, Math.PI * 2)
  ctx.fill()

  // 标题区
  ctx.setFillStyle('#e3b45d')
  ctx.setFontSize(14)
  ctx.setTextAlign('center')
  ctx.fillText('卜可思议 · 宠物塔罗', width / 2, 34)

  ctx.setFillStyle('#fff7df')
  ctx.setFontSize(24)
  ctx.fillText(`${petName}的三牌阵`, width / 2, 66)

  ctx.setFillStyle('rgba(255,250,238,0.66)')
  ctx.setFontSize(13)
  ctx.fillText(themeName, width / 2, 92)
  ctx.setTextAlign('left')
  drawWrappedText(ctx, reading.question || '今天该怎样陪它最好？', width / 2 - 130, 118, 260, 18, 2, 13)

  // 三张牌
  const cardWidth = 86
  const cardHeight = 134
  const cardY = 170

  reading.cards.forEach((card, i) => {
    const cardX = width / 2 - (cardWidth * 1.5) - 12 + i * (cardWidth + 18)

    ctx.setTextAlign('center')
    ctx.setFillStyle('#fff3d0')
    drawRoundedRect(ctx, cardX, cardY, cardWidth, cardHeight, 12)

    ctx.setFillStyle('#21151b')
    ctx.setFontSize(34)
    ctx.fillText(card.emoji, cardX + cardWidth / 2, cardY + 46)

    ctx.setFillStyle('#21151b')
    ctx.setFontSize(14)
    ctx.fillText(card.card_name, cardX + cardWidth / 2, cardY + 78)

    ctx.setFillStyle('rgba(33,21,27,0.58)')
    ctx.setFontSize(12)
    ctx.fillText(card.orientationText || '', cardX + cardWidth / 2, cardY + 102)

    ctx.setFillStyle('rgba(255,250,238,0.58)')
    ctx.fillText(card.position || ['问题', '阻碍', '建议'][i], cardX + cardWidth / 2, cardY + cardHeight + 22)
  })

  // 解读摘要
  ctx.setFillStyle('rgba(255,250,238,0.07)')
  drawRoundedRect(ctx, 26, 340, width - 52, 156, 18)

  ctx.setFillStyle('#e3b45d')
  ctx.setFontSize(14)
  ctx.fillText('综合牌意', width / 2, 366)

  ctx.setFillStyle('rgba(255,250,238,0.88)')
  ctx.setFontSize(13)
  ctx.setTextAlign('left')
  drawWrappedText(ctx, reading.summary || reading.ai_interpretation, 44, 394, width - 88, 20, 4, 13)

  ctx.setFillStyle('rgba(111,189,169,0.16)')
  drawRoundedRect(ctx, 26, 512, width - 52, 42, 21)
  ctx.setFillStyle('#9be1cc')
  ctx.setFontSize(12)
  ctx.setTextAlign('center')
  ctx.fillText((reading.keeperNote || '今天给它一个稳定的小回应。').slice(0, 28), width / 2, 538)

  // 底部
  ctx.setFillStyle('rgba(255,250,238,0.46)')
  ctx.setFontSize(12)
  ctx.fillText('解读它的不可思议，懂它的每一个小心思', width / 2, height - 24)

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
