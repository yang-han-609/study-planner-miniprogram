App({
  onLaunch() {
    try {
      const constants = require('./utils/constants.js')

      // 首次启动：本地存储为空时，自动注入示例数据
      let courses = wx.getStorageSync('courses')
      if (!courses || courses.length === 0) {
        wx.setStorageSync('courses', constants.DEFAULT_COURSES)
        courses = constants.DEFAULT_COURSES
      }

      let homeworks = wx.getStorageSync('homeworks')
      if (!homeworks || homeworks.length === 0) {
        wx.setStorageSync('homeworks', constants.DEFAULT_HOMEWORKS)
        homeworks = constants.DEFAULT_HOMEWORKS
      }

      let plannings = wx.getStorageSync('plannings')
      if (!plannings || plannings.length === 0) {
        wx.setStorageSync('plannings', constants.DEFAULT_PLANNINGS)
        plannings = constants.DEFAULT_PLANNINGS
      }

      console.log(`课程序列已启动：${courses.length} 课程，${homeworks.length} 作业，${plannings.length} 规划`)
    } catch (e) {
      console.log('读取本地存储出错', e)
    }
  },

  globalData: {
    version: '1.0.0'
  }
})
