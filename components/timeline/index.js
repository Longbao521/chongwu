Component({
  properties: {
    petId: {
      type: String,
      value: ''
    }
  },

  data: {
    currentYear: 0,
    currentMonth: 0,
    today: '',
    selectedDate: '',
    selectedDateShow: '',
    weekdays: ['日', '一', '二', '三', '四', '五', '六'],
    dayRows: [],
    events: []
  },

  ready() {
    const now = new Date()
    this.setData({
      currentYear: now.getFullYear(),
      currentMonth: now.getMonth() + 1,
      today: this._formatDate(now)
    })
    setTimeout(() => {
      this._buildCalendar()
    }, 100)
  },

  methods: {
    _formatDate(date) {
      const y = date.getFullYear()
      const m = String(date.getMonth() + 1).padStart(2, '0')
      const d = String(date.getDate()).padStart(2, '0')
      return `${y}-${m}-${d}`
    },

    _buildCalendar() {
      const { currentYear, currentMonth, today } = this.data
      const firstDay = new Date(currentYear, currentMonth - 1, 1)
      const lastDay = new Date(currentYear, currentMonth, 0)
      const startWeekday = firstDay.getDay()
      const totalDays = lastDay.getDate()

      const eventDates = this._getEventDates()
      const days = []

      for (let i = 0; i < startWeekday; i++) {
        days.push({ isEmpty: true, day: '', date: '' })
      }
      for (let d = 1; d <= totalDays; d++) {
        const dateStr = `${currentYear}-${String(currentMonth).padStart(2, '0')}-${String(d).padStart(2, '0')}`
        days.push({
          isEmpty: false,
          day: d,
          date: dateStr,
          hasEvent: eventDates.indexOf(dateStr) >= 0
        })
      }

      const rows = []
      for (let i = 0; i < days.length; i += 7) {
        const row = days.slice(i, i + 7)
        while (row.length < 7) {
          row.push({ isEmpty: true, day: '', date: '' })
        }
        rows.push(row)
      }

      this.setData({ dayRows: rows })
    },

    _getEventDates() {
      try {
        const storage = require('../../utils/storage.js')
        const diaries = storage.getDiaries(this.properties.petId) || []
        const currentMonthStr = `${this.data.currentYear}-${String(this.data.currentMonth).padStart(2, '0')}`
        const result = []
        const seen = {}
        for (let i = 0; i < diaries.length; i++) {
          const d = diaries[i]
          if (!d || !d.created_at) continue
          const dateStr = this._formatDate(new Date(d.created_at))
          if (dateStr.substring(0, 7) === currentMonthStr && !seen[dateStr]) {
            seen[dateStr] = true
            result.push(dateStr)
          }
        }
        return result
      } catch (e) {
        return []
      }
    },

    _loadEvents(dateStr) {
      try {
        const storage = require('../../utils/storage.js')
        const diaries = storage.getDiaries(this.properties.petId) || []
        const events = []
        for (let i = 0; i < diaries.length; i++) {
          const d = diaries[i]
          if (!d || !d.created_at) continue
          const dStr = this._formatDate(new Date(d.created_at))
          if (dStr === dateStr) {
            events.push({
              id: d.id || i,
              type: 'diary',
              title: d.title || '日记',
              description: d.content ? d.content.substring(0, 50) : '查看详情',
              time: new Date(d.created_at).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
            })
          }
        }
        this.setData({ events })
      } catch (e) {
        this.setData({ events: [] })
      }
    },

    onDayTap(e) {
      const dateStr = e.currentTarget.dataset.date
      if (!dateStr) return
      const date = new Date(dateStr)
      this.setData({
        selectedDate: dateStr,
        selectedDateShow: `${date.getMonth() + 1}月${date.getDate()}日`
      })
      this._loadEvents(dateStr)
    },

    onPrevMonth() {
      let { currentYear, currentMonth } = this.data
      if (currentMonth === 1) {
        currentMonth = 12
        currentYear--
      } else {
        currentMonth--
      }
      this.setData({ currentYear, currentMonth, selectedDate: '' })
      this._buildCalendar()
    },

    onNextMonth() {
      let { currentYear, currentMonth } = this.data
      if (currentMonth === 12) {
        currentMonth = 1
        currentYear++
      } else {
        currentMonth++
      }
      this.setData({ currentYear, currentMonth, selectedDate: '' })
      this._buildCalendar()
    }
  }
})