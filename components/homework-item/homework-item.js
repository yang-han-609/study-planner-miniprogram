Component({
  properties: {
    item: {
      type: Object,
      value: {}
    }
  },
  methods: {
    onToggle(e) {
      const id = this.data.item.id
      this.triggerEvent('togglecomplete', { id })
    },
    onDelete(e) {
      const id = this.data.item.id
      this.triggerEvent('delete', { id })
    }
  }
})
