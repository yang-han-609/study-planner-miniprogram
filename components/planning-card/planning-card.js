Component({
  properties: {
    item: {
      type: Object,
      value: {}
    }
  },
  methods: {
    onProgressChange(e) {
      const id = this.data.item.id
      const value = e.detail.value
      this.triggerEvent('progresschange', { id, value })
    },
    onDelete(e) {
      const id = this.data.item.id
      this.triggerEvent('delete', { id })
    },
    onTapCard() {
      const item = this.data.item
      if (item.isFixed && item.pagePath) {
        wx.navigateTo({
          url: item.pagePath
        })
      }
    }
  }
})
