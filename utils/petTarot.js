const tarotMeanings = require('./tarotMeanings.js')

const TAROT_POSITIONS = ['问题（它看见的核心）', '阻碍（它卡住的结）', '建议（它递来的爪印）']

const QUESTION_OPTIONS = [
  { id: 'thought', label: '它今天在想什么？', question: '它今天在想什么？' },
  { id: 'relationship', label: '关系如何？', question: '我们最近的关系如何？' },
  { id: 'abnormal', label: '反常原因', question: '它最近为什么有点反常？' }
]

const TAROT_CARDS = tarotMeanings.cards.map(card => ({
  ...card,
  image: `/assets/tarot/${card.id}.png`
}))

const TAROT_CARD_BY_ID = TAROT_CARDS.reduce((map, card) => {
  map[card.id] = card
  return map
}, {})

function normalizePetProfile(value) {
  const type = value && value.type === 'dog' ? 'dog' : 'cat'
  return {
    type,
    name: cleanText(value && value.name, type === 'dog' ? '小狗' : '猫咪'),
    breed: cleanText(value && value.breed, '暂未填写')
  }
}

function cleanText(value, fallback) {
  const text = String(value || '').trim()
  return text ? text.slice(0, 200) : fallback
}

function randomInt(max) {
  return Math.floor(Math.random() * max)
}

function shuffleDeck(deck) {
  const copy = deck.slice()
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1)
    const current = copy[i]
    copy[i] = copy[j]
    copy[j] = current
  }
  return copy
}

function drawTarotCards() {
  return shuffleDeck(TAROT_CARDS)
    .slice(0, 3)
    .map((card, index) => enrichTarotCard(card, index))
}

function enrichTarotCard(card, index, orientation) {
  const isReversed = orientation ? orientation === '逆位' : randomInt(2) === 1
  return {
    ...card,
    keywordsText: card.keywords.join(' / '),
    position: TAROT_POSITIONS[index] || `第${index + 1}张`,
    isReversed,
    orientation: isReversed ? '逆位' : '正位',
    meaning: isReversed ? card.reversed : card.upright
  }
}

function normalizeTarotCards(cards) {
  return (cards || [])
    .slice(0, 3)
    .map((card, index) => {
      const source = TAROT_CARD_BY_ID[Number(card && card.id)]
      if (!source) return null
      return enrichTarotCard(source, index, card.orientation)
    })
    .filter(Boolean)
}

function buildPetTarotReading(question, petProfileValue, cardsValue) {
  const petProfile = normalizePetProfile(petProfileValue)
  const cards = normalizeTarotCards(cardsValue)
  const petLabel = petProfile.type === 'dog' ? '狗狗' : '猫猫'
  const questionText = cleanText(question, '它今天在想什么？')

  const cardInsights = cards.map(card => ({
    position: card.position,
    name: card.name,
    english: card.english,
    orientation: card.orientation,
    image: card.image,
    keywords: card.keywords,
    title: `${card.name}${card.orientation}`,
    short: createShortLine(card, petLabel),
    text: createCardText(card, petProfile, questionText)
  }))

  const summary = createSummary(questionText, petProfile, cards)
  const keeperNote = createKeeperNote(petProfile, cards)
  const interpretation = [
    '## 单牌解析',
    cardInsights.map(item => `### ${item.title}：${item.short}\n${item.text}`).join('\n\n'),
    '## 综合解读',
    summary,
    keeperNote
  ].join('\n\n')

  return {
    question: questionText,
    petProfile,
    cards,
    cardInsights,
    summary,
    keeperNote,
    adviceChips: cards.reduce((list, card) => list.concat(card.keywords.slice(0, 2)), []).slice(0, 5),
    interpretation
  }
}

function createShortLine(card, petLabel) {
  const reversedText = card.orientation === '逆位' ? '先慢下来，听懂小小卡点' : '顺着状态，看见它的小心思'
  return `${petLabel}说：${reversedText}`
}

function createCardText(card, petProfile, question) {
  const petName = petProfile.name
  const petLabel = petProfile.type === 'dog' ? '狗狗' : '猫猫'
  const context = petProfile.breed === '暂未填写' ? petLabel : `${petProfile.breed}${petLabel}`
  const orientationLead = card.orientation === '逆位'
    ? '这不是坏牌，更像是在提醒你：它现在有一点卡住，需要你把节奏放慢。'
    : '这张牌的能量比较顺，像是它愿意把一点真实状态露给你看。'

  return `围绕「${question}」，${card.name}${card.orientation}落在「${card.position}」。牌意是：${card.meaning}${orientationLead}${petName}作为${context}，可能正在用行为告诉你这些关键词：${card.keywords.join('、')}。你可以先观察它最近叫、躲、蹭、追逐、守着某个位置的时刻，答案往往藏在这些重复的小动作里。`
}

function createSummary(question, petProfile, cards) {
  const petName = petProfile.name
  const first = cards[0]
  const second = cards[1]
  const third = cards[2]
  return `主人呀，关于「${question}」，${petName}递来的三张牌不是在给一个绝对答案，而是在拼出它的小世界。${first.name}${first.orientation}说明它当下最在意的核心；${second.name}${second.orientation}指出它卡住、犹豫或反复确认的地方；${third.name}${third.orientation}则像一枚爪印，提醒你下一步可以怎样靠近它。`
}

function createKeeperNote(petProfile, cards) {
  const petName = petProfile.name
  const reversedCount = cards.filter(card => card.orientation === '逆位').length
  if (reversedCount >= 2) {
    return `给铲屎官的悄悄话：今天先不要急着改变${petName}，也不要一看到反常就立刻纠正。先给它稳定的饭点、熟悉的声音和一个可退回的小角落，等它安静两三秒后再回应，会比追着问“你怎么了”更有效。`
  }
  return `给铲屎官的悄悄话：今天可以用一个明确又温柔的小仪式回应${petName}，比如固定时间陪玩、轻声叫它名字、摸摸它习惯被摸的位置，或整理它喜欢待的角落。它要的不是复杂答案，而是“主人听见我了”。`
}

module.exports = {
  tarotSource: tarotMeanings.source,
  QUESTION_OPTIONS,
  TAROT_CARDS,
  TAROT_POSITIONS,
  drawTarotCards,
  normalizeTarotCards,
  normalizePetProfile,
  buildPetTarotReading
}
