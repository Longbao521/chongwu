Component({
  properties: {
    fortune: {
      type: Object,
      value: null
    },
    loading: {
      type: Boolean,
      value: false
    }
  },

  data: {
    moodEmojis: {
      '开心': '😊',
      '慵懒': '😴',
      '调皮': '😼',
      '神秘': '🔮',
      '高冷': '😤',
      '黏人': '❤️',
      '好奇': '🤔',
      '傲娇': '👑'
    }
  },

  methods: {
    onRefresh() {
      this.triggerEvent('refresh')
    },

    onShare() {
      this.triggerEvent('share')
    }
  }
})
