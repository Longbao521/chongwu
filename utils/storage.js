/**
 * 数据存储层工具类
 * 统一管理 pets/fortunes/diaries/tarot/tests/chat 等数据的存取
 */

// Storage Keys
const STORAGE_KEYS = {
  PETS: 'pets',
  CURRENT_PET: 'currentPetId',
  FORTUNES: 'fortunes',
  DIARIES: 'diaries',
  TAROT: 'tarot',
  TESTS: 'tests',
  CHAT: 'chat',
  SETTINGS: 'settings'
}

// 唯一ID生成
function generateId() {
  return 'pet_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
}

/**
 * 获取所有猫咪
 */
function getPets() {
  return wx.getStorageSync(STORAGE_KEYS.PETS) || []
}

/**
 * 保存猫咪列表
 */
function savePets(pets) {
  wx.setStorageSync(STORAGE_KEYS.PETS, pets)
}

/**
 * 获取当前选中猫咪ID
 */
function getCurrentPetId() {
  return wx.getStorageSync(STORAGE_KEYS.CURRENT_PET) || null
}

/**
 * 设置当前选中猫咪
 */
function setCurrentPetId(id) {
  wx.setStorageSync(STORAGE_KEYS.CURRENT_PET, id)
}

/**
 * 获取当前猫咪信息
 */
function getCurrentPet() {
  const pets = getPets()
  const currentId = getCurrentPetId()
  return pets.find(p => p.id === currentId) || null
}

/**
 * 添加猫咪
 */
function addPet(petData) {
  const pets = getPets()
  const newPet = {
    id: generateId(),
    ...petData,
    created_at: Date.now()
  }
  pets.push(newPet)
  savePets(pets)
  // 如果是第一只猫，自动设为当前
  if (pets.length === 1) {
    setCurrentPetId(newPet.id)
  }
  return newPet
}

/**
 * 更新猫咪
 */
function updatePet(id, updates) {
  const pets = getPets()
  const index = pets.findIndex(p => p.id === id)
  if (index !== -1) {
    pets[index] = { ...pets[index], ...updates }
    savePets(pets)
    return pets[index]
  }
  return null
}

/**
 * 删除猫咪
 */
function deletePet(id) {
  const pets = getPets()
  const filtered = pets.filter(p => p.id !== id)
  savePets(filtered)
  // 如果删除的是当前猫，选择第一只
  if (getCurrentPetId() === id) {
    setCurrentPetId(filtered.length > 0 ? filtered[0].id : null)
  }
}

/**
 * 切换当前猫咪
 */
function switchPet(id) {
  const pets = getPets()
  if (pets.find(p => p.id === id)) {
    setCurrentPetId(id)
    return true
  }
  return false
}

/**
 * 获取今日运势
 */
function getTodayFortune(petId) {
  const fortunes = wx.getStorageSync(STORAGE_KEYS.FORTUNES) || []
  const today = formatDate(new Date())
  return fortunes.find(f => f.pet_id === petId && f.date === today) || null
}

/**
 * 保存运势
 */
function saveFortune(fortune) {
  const fortunes = wx.getStorageSync(STORAGE_KEYS.FORTUNES) || []
  const today = formatDate(new Date())
  const existing = fortunes.findIndex(f => f.pet_id === fortune.pet_id && f.date === today)

  if (existing !== -1) {
    fortunes[existing] = { ...fortunes[existing], ...fortune }
  } else {
    fortunes.push({
      id: generateId(),
      ...fortune,
      created_at: Date.now()
    })
  }
  wx.setStorageSync(STORAGE_KEYS.FORTUNES, fortunes)
}

/**
 * 获取运势刷新计数
 */
function getFortuneRefreshCount(petId) {
  const fortune = getTodayFortune(petId)
  return fortune ? fortune.refresh_count || 0 : 0
}

/**
 * 增加运势刷新计数
 */
function incrementFortuneRefreshCount(petId) {
  const fortunes = wx.getStorageSync(STORAGE_KEYS.FORTUNES) || []
  const today = formatDate(new Date())
  const index = fortunes.findIndex(f => f.pet_id === petId && f.date === today)

  if (index !== -1) {
    fortunes[index].refresh_count = (fortunes[index].refresh_count || 0) + 1
    wx.setStorageSync(STORAGE_KEYS.FORTUNES, fortunes)
    return fortunes[index].refresh_count
  }
  return 0
}

/**
 * 获取日记列表
 */
function getDiaries(petId) {
  const diaries = wx.getStorageSync(STORAGE_KEYS.DIARIES) || []
  return diaries.filter(d => d.pet_id === petId).sort((a, b) => b.created_at - a.created_at)
}

/**
 * 添加日记
 */
function addDiary(diaryData) {
  const diaries = wx.getStorageSync(STORAGE_KEYS.DIARIES) || []
  const newDiary = {
    id: generateId(),
    ...diaryData,
    created_at: Date.now()
  }
  diaries.push(newDiary)
  wx.setStorageSync(STORAGE_KEYS.DIARIES, diaries)
  return newDiary
}

/**
 * 更新日记
 */
function updateDiary(id, updates) {
  const diaries = wx.getStorageSync(STORAGE_KEYS.DIARIES) || []
  const index = diaries.findIndex(d => d.id === id)
  if (index !== -1) {
    diaries[index] = { ...diaries[index], ...updates }
    wx.setStorageSync(STORAGE_KEYS.DIARIES, diaries)
    return diaries[index]
  }
  return null
}

/**
 * 删除日记
 */
function deleteDiary(id) {
  const diaries = wx.getStorageSync(STORAGE_KEYS.DIARIES) || []
  wx.setStorageSync(STORAGE_KEYS.DIARIES, diaries.filter(d => d.id !== id))
}

/**
 * 获取塔罗记录列表
 */
function getTarotReadings(petId) {
  const readings = wx.getStorageSync(STORAGE_KEYS.TAROT) || []
  return readings.filter(r => r.pet_id === petId).sort((a, b) => b.created_at - a.created_at)
}

/**
 * 保存塔罗记录
 */
function addTarotReading(readingData) {
  const readings = wx.getStorageSync(STORAGE_KEYS.TAROT) || []
  const newReading = {
    id: generateId(),
    ...readingData,
    created_at: Date.now()
  }
  readings.push(newReading)
  wx.setStorageSync(STORAGE_KEYS.TAROT, readings)
  return newReading
}

/**
 * 获取测试结果列表
 */
function getTestResults(petId) {
  const results = wx.getStorageSync(STORAGE_KEYS.TESTS) || []
  return results.filter(r => r.pet_id === petId).sort((a, b) => b.created_at - a.created_at)
}

/**
 * 保存测试结果
 */
function addTestResult(resultData) {
  const results = wx.getStorageSync(STORAGE_KEYS.TESTS) || []
  const newResult = {
    id: generateId(),
    ...resultData,
    created_at: Date.now()
  }
  results.push(newResult)
  wx.setStorageSync(STORAGE_KEYS.TESTS, results)
  return newResult
}

/**
 * 获取聊天记录
 */
function getChatMessages() {
  return wx.getStorageSync(STORAGE_KEYS.CHAT) || []
}

/**
 * 保存聊天记录
 */
function addChatMessage(message) {
  const messages = wx.getStorageSync(STORAGE_KEYS.CHAT) || []
  messages.push({
    id: generateId(),
    ...message,
    created_at: Date.now()
  })
  // 保留最近30条
  const trimmed = messages.slice(-30)
  wx.setStorageSync(STORAGE_KEYS.CHAT, trimmed)
}

/**
 * 清空聊天记录
 */
function clearChatMessages() {
  wx.setStorageSync(STORAGE_KEYS.CHAT, [])
}

/**
 * 获取设置项
 */
function getSettings() {
  return wx.getStorageSync(STORAGE_KEYS.SETTINGS) || {
    pushEnabled: true,
    pushTime: '08:00',
    theme: 'light'
  }
}

/**
 * 保存设置项
 */
function saveSettings(settings) {
  wx.setStorageSync(STORAGE_KEYS.SETTINGS, settings)
}

/**
 * 格式化日期为 YYYY-MM-DD
 */
function formatDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

module.exports = {
  STORAGE_KEYS,
  generateId,
  getPets,
  savePets,
  getCurrentPetId,
  setCurrentPetId,
  getCurrentPet,
  addPet,
  updatePet,
  deletePet,
  switchPet,
  getTodayFortune,
  saveFortune,
  getFortuneRefreshCount,
  incrementFortuneRefreshCount,
  getDiaries,
  addDiary,
  updateDiary,
  deleteDiary,
  getTarotReadings,
  addTarotReading,
  getTestResults,
  addTestResult,
  getChatMessages,
  addChatMessage,
  clearChatMessages,
  getSettings,
  saveSettings,
  formatDate
}