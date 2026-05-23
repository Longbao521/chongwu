// pet-profile.js
const app = getApp()
const storage = require('../../utils/storage.js')

Page({
  data: {
    avatarUrl: '',
    name: '',
    species: 'cat',
    breed: '',
    birthday: '',
    gender: 'unknown',
    editing: false,
    petId: null
  },

  onLoad(options) {
    const { id } = options
    if (id) {
      this.setData({ petId: id, editing: true })
      this.loadPetProfile(id)
    }
  },

  onChooseAvatar(e) {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: res => {
        const tempFilePath = res.tempFiles[0].tempFilePath
        this.setData({ avatarUrl: tempFilePath })
      }
    })
  },

  onNameInput(e) {
    this.setData({ name: e.detail.value })
  },

  onSpeciesChange(e) {
    this.setData({ species: e.currentTarget.dataset.species })
  },

  onBreedInput(e) {
    this.setData({ breed: e.detail.value })
  },

  onBirthdayChange(e) {
    this.setData({ birthday: e.detail.value })
  },

  onGenderChange(e) {
    this.setData({ gender: e.currentTarget.dataset.gender })
  },

  onSave() {
    const { name, species, breed, birthday, avatarUrl, gender, editing, petId } = this.data

    if (!name) {
      wx.showToast({ title: '请输入宠物名字', icon: 'none' })
      return
    }

    // 检查猫咪数量限制（最多5只）
    const pets = storage.getPets()
    if (!editing && pets.length >= 5) {
      wx.showModal({
        title: '已达上限',
        content: '最多只能添加5只宠物哦～',
        showCancel: false
      })
      return
    }

    const petData = {
      name,
      species,
      breed,
      birthday,
      avatar: avatarUrl,
      gender,
      personality_tags: []
    }

    if (editing && petId) {
      // 更新现有宠物
      storage.updatePet(petId, petData)
    } else {
      // 添加新宠物
      storage.addPet(petData)
    }

    // 刷新全局数据
    app.refreshGlobalData()

    wx.showToast({ title: '保存成功', icon: 'success' })

    setTimeout(() => {
      wx.navigateBack()
    }, 1500)
  },

  loadPetProfile(id) {
    const pets = storage.getPets()
    const pet = pets.find(p => p.id === id)
    if (pet) {
      this.setData({
        name: pet.name,
        species: pet.species || 'cat',
        breed: pet.breed || '',
        birthday: pet.birthday || '',
        avatarUrl: pet.avatar || '',
        gender: pet.gender || 'unknown'
      })
    }
  }
})