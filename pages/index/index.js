const storage = require('../../utils/storage.js')
const dateUtil = require('../../utils/date.js')

Page({
  data: {
    banners: [],
    todayCourses: [],
    todayHomeworkCount: 0,
    allPlanningCount: 0,
    completedPlanningCount: 0,
    greeting: ''
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const today = dateUtil.getDayOfWeek()
    let todayCourses = storage.getCoursesByDay(today)
    todayCourses = dateUtil.sortCoursesByTime(todayCourses)

    const homeworks = storage.getHomeworks()
    const todayHomeworkCount = homeworks.filter(h => !h.completed).length

    const plannings = storage.getPlannings()
    const planningInProgress = plannings.filter(p => p.status === 'in_progress').length

    const hour = new Date().getHours()
    let greeting = '晚上好'
    if (hour < 6) greeting = '凌晨好'
    else if (hour < 12) greeting = '早上好'
    else if (hour < 14) greeting = '中午好'
    else if (hour < 18) greeting = '下午好'

    const allPlanningCount = plannings.length
    const completedPlanningCount = plannings.filter(p => p.status === 'completed').length

    const courseText = todayCourses.length === 0 ? '今天还没有课程' : `今日 ${todayCourses.length} 节课`
    const homeworkText = todayHomeworkCount === 0 ? '没有待完成作业' : `待完成 ${todayHomeworkCount} 项作业`
    const planningText = allPlanningCount === 0
      ? '还没有学习规划'
      : `共 ${allPlanningCount} 项，已完成 ${completedPlanningCount} 项`

    const banners = [
      { id: 1, link: '/pages/schedule/schedule', title: courseText, subTitle: '点击查看完整课表', image: '/images/banner/banner_today.jpg' },
      { id: 2, link: '/pages/homework/homework', title: homeworkText, subTitle: '点击查看所有作业', image: '/images/banner/banner_homework.jpg' },
      { id: 3, link: '/pages/planning/planning', title:planningText , subTitle: '本周学习进度', image: '/images/banner/banner_goal.jpg' }
    ]

    this.setData({
      todayCourses,
      todayHomeworkCount,
      allPlanningCount: allPlanningCount,
      completedPlanningCount: completedPlanningCount,
      greeting,
      banners
    })
  },

  onBannerTap(e) {
    const link = e.currentTarget.dataset.link
    wx.switchTab({ url: link })
  },

  onCourseTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/course-detail/course-detail?id=${id}` })
  },

  onGotoSchedule() {
    wx.switchTab({ url: '/pages/schedule/schedule' })
  },

  onGotoHomework() {
    wx.switchTab({ url: '/pages/homework/homework' })
  },

  onGotoPlanning() {
    wx.switchTab({ url: '/pages/planning/planning' })
  },

  onTapAddCourse() {
    wx.navigateTo({ url: '/pages/add-course/add-course' })
  },

  onShareAppMessage() {
    return{
      title:"是朋友就帮我点一点",
      path:"/pages/index/index",
      imageUrl:'https://ts1.tc.mm.bing.net/th/id/R-C.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0'
    }
  }
})
