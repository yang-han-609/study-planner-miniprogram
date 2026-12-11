const storage = require('../../utils/storage.js')
const dateUtil = require('../../utils/date.js')

Page({
  data: {
    tabs: ['待完成', '已完成'],
    activeTab: 0,
    pendingList: [],
    completedList: [],
    displayList: [],
    totalCount: 0
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  onPullDownRefresh() {
    this.loadData()
    wx.stopPullDownRefresh()
  },

  loadData() {
    const all = storage.getHomeworks()
    const courses = storage.getCourses()
    const courseMap = {}
    courses.forEach(c => { courseMap[c.id] = c })

    const enriched = all.map(h => {
      const course = courseMap[h.courseId]
      const daysLeft = dateUtil.getDaysLeft(h.deadline)
      return {
        ...h,
        courseName: course ? course.name : '未知课程',
        courseColor: course ? course.color : '#ccc',
        daysLeft,
        deadlineText: daysLeft < 0 ? `已逾期 ${-daysLeft} 天` : `还剩 ${daysLeft} 天`
      }
    })

    const pending = enriched.filter(h => !h.completed).sort((a, b) => dateUtil.dateCompare(a.deadline, b.deadline))
    const completed = enriched.filter(h => h.completed).sort((a, b) => dateUtil.dateCompare(b.deadline, a.deadline))

    const display = this.data.activeTab === 0 ? pending : completed

    this.setData({
      pendingList: pending,
      completedList: completed,
      displayList: display,
      totalCount: all.length
    })
  },

  onTapTab(e) {
    const idx = Number(e.currentTarget.dataset.idx)
    const display = idx === 0 ? this.data.pendingList : this.data.completedList
    this.setData({
      activeTab: idx,
      displayList: display
    })
  },

  onToggleComplete(e) {
    const id = e.detail.id
    storage.toggleHomeworkComplete(id)
    this.loadData()
  },

  onDelete(e) {
    const id = e.detail.id
    wx.showModal({
      title: '提示',
      content: '确认删除该作业？',
      success: (res) => {
        if (res.confirm) {
          storage.deleteHomework(id)
          wx.showToast({ title: '删除成功', icon: 'success' })
          this.loadData()
        }
      }
    })
  },

  onTapAdd() {
    wx.navigateTo({
      url: '/pages/add-homework/add-homework'
    })
  }
})
