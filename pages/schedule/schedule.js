const storage = require('../../utils/storage.js')
const dateUtil = require('../../utils/date.js')

Page({
  data: {
    weekDays: ['', '周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    dayTabs: [1, 2, 3, 4, 5, 6, 7],
    activeDay: 1,
    coursesByDay: [],
    totalCount: 0
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    // 保持用户当前选中的星期，不要重置为今天
    const currentDay = this.data.activeDay
    this.loadCoursesForDay(currentDay)
  },

  onPullDownRefresh() {
    const currentDay = this.data.activeDay
    const courses = storage.getCourses()
    this.setData({ totalCount: courses.length })
    this.loadCoursesForDay(currentDay)
    wx.stopPullDownRefresh()
  },

  loadData() {
    const today = dateUtil.getDayOfWeek()
    const courses = storage.getCourses()
    this.setData({
      activeDay: today,
      totalCount: courses.length
    })
    this.loadCoursesForDay(today)
  },

  loadCoursesForDay(day) {
    let courses = storage.getCoursesByDay(day)
    courses = dateUtil.sortCoursesByTime(courses)
    this.setData({
      coursesByDay: courses,
      activeDay: day
    })
  },

  onTapDay(e) {
    const day = Number(e.currentTarget.dataset.day)
    this.loadCoursesForDay(day)
  },

  onTapCourse(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/course-detail/course-detail?id=${id}`
    })
  },

  onTapAdd() {
    wx.navigateTo({
      url: '/pages/add-course/add-course'
    })
  },

  onTapHome() {
    wx.switchTab({
      url: '/pages/schedule/schedule'
    })
  }
})
