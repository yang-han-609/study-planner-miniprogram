const storage = require('../../utils/storage.js')
const dateUtil = require('../../utils/date.js')

Page({
  data: {
    course: null,
    homeworkList: [],
    dayLabels: []
  },

  onLoad(options) {
    this.courseId = options.id
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const course = storage.getCourseById(this.courseId)
    if (!course) {
      wx.showToast({ title: '课程不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 800)
      return
    }

    const dayLabels = course.dayOfWeek.map(d => {
      const names = ['', '周一', '周二', '周三', '周四', '周五', '周六', '周日']
      return names[d]
    })

    const homeworks = storage.getHomeworksByCourse(this.courseId)
    const enriched = homeworks.map(h => ({
      ...h,
      daysLeft: dateUtil.getDaysLeft(h.deadline),
      deadlineText: dateUtil.getDaysLeft(h.deadline) < 0 ? `已逾期 ${-dateUtil.getDaysLeft(h.deadline)} 天` : `还剩 ${dateUtil.getDaysLeft(h.deadline)} 天`
    }))

    this.setData({
      course,
      homeworkList: enriched,
      dayLabels
    })
  },

  onEdit() {
    wx.showToast({ title: '编辑功能暂未实现', icon: 'none' })
  },

  onDelete() {
    wx.showModal({
      title: '提示',
      content: '确定要删除此课程吗？相关作业也会被删除',
      success: (res) => {
        if (res.confirm) {
          storage.deleteCourse(this.courseId)
          const hws = storage.getHomeworks().filter(h => h.courseId !== this.courseId)
          storage.saveHomeworks(hws)
          wx.showToast({ title: '删除成功', icon: 'success' })
          setTimeout(() => wx.navigateBack(), 800)
        }
      }
    })
  },

  onToggleHomework(e) {
    const id = e.currentTarget.dataset.id
    storage.toggleHomeworkComplete(id)
    this.loadData()
  },

  onDeleteHomework(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定要删除此作业吗？',
      success: (res) => {
        if (res.confirm) {
          storage.deleteHomework(id)
          this.loadData()
        }
      }
    })
  },

  onAddHomework() {
    wx.navigateTo({
      url: `/pages/add-homework/add-homework?courseId=${this.courseId}`
    })
  }
})
