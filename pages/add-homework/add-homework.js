const storage = require('../../utils/storage.js')
const dateUtil = require('../../utils/date.js')

Page({
  data: {
    title: '',
    description: '',
    deadline: '',
    courseId: '',
    courseList: [],
    selectedCourseIdx: 0
  },

  onLoad(options) {
    const courses = storage.getCourses()
    const courseId = options.courseId || ''
    let selectedIdx = 0
    if (courseId) {
      const idx = courses.findIndex(c => c.id === courseId)
      if (idx !== -1) selectedIdx = idx
    }

    this.setData({
      courseList: courses,
      courseId: courseId || (courses[0] && courses[0].id) || '',
      selectedCourseIdx: selectedIdx,
      deadline: dateUtil.getTodayDate()
    })
  },

  onInputTitle(e) {
    this.setData({ title: e.detail.value })
  },

  onInputDesc(e) {
    this.setData({ description: e.detail.value })
  },

  onDeadlineChange(e) {
    this.setData({ deadline: e.detail.value })
  },

  onCourseChange(e) {
    const idx = Number(e.detail.value)
    this.setData({
      selectedCourseIdx: idx,
      courseId: this.data.courseList[idx].id
    })
  },

  onSubmit() {
    if (!this.data.title.trim()) {
      wx.showToast({ title: '请输入作业标题', icon: 'none' })
      return
    }
    if (!this.data.courseId) {
      wx.showToast({ title: '请选择关联课程', icon: 'none' })
      return
    }
    if (!this.data.deadline) {
      wx.showToast({ title: '请选择截止日期', icon: 'none' })
      return
    }

    const newHw = {
      id: dateUtil.generateId('hw'),
      courseId: this.data.courseId,
      title: this.data.title.trim(),
      description: this.data.description.trim(),
      deadline: this.data.deadline,
      completed: false
    }

    storage.addHomework(newHw)
    wx.showToast({ title: '添加成功', icon: 'success' })
    setTimeout(() => wx.navigateBack(), 800)
  }
})
