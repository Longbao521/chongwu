// pet-profile.js
const app = getApp()

Page({
  data: {
    avatarUrl: '',
    name: '',
    species: 'cat',
    breed: '',
    birthday: ''
  },

  onLoad(options) {
    const { id } = options
    if (id) {
      this.setData({ petId: id })
      this.loadPetProfile(id)
    }
  },

  onChooseAvatar(e) {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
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

  onSave() {
    const { name, species, breed, birthday, avatarUrl } = this.data

    if (!name) {
      wx.showToast({ title: '请输入宠物名字', icon: 'none' })
      return
    }

    const petData = {
      name,
      species,
      breed,
      birthday,
      avatarUrl
    }

    // TODO: 调用后端 API 保存
    console.log('保存宠物档案:', petData)
    wx.showToast({ title: '保存成功', icon: 'success' })
  },

  loadPetProfile(id) {
    // TODO: 调用后端 API 获取宠物信息
  }
})