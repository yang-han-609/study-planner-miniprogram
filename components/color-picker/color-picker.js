Component({
  properties: {
    colors: {
      type: Array,
      value: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2']
    },
    selected: {
      type: String,
      value: '#FF6B6B'
    }
  },
  methods: {
    onSelect(e) {
      const color = e.currentTarget.dataset.color
      this.triggerEvent('change', { color })
    }
  }
})
