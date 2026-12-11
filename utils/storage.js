const COURSES_KEY = 'courses'// 课程数据在本地存储的键名
const HOMEWORKS_KEY = 'homeworks'// 作业数据本地存储键名
const PLANNINGS_KEY = 'plannings'// 日程/计划数据本地存储键名
const SETTINGS_KEY = 'settings'// 设置项本地存储键名
// 获取全部课程列表
function getCourses() {
  return wx.getStorageSync(COURSES_KEY) || []
}
// 完整覆盖保存课程数组到本地存储
function saveCourses(courses) {
  wx.setStorageSync(COURSES_KEY, courses)
}
// 新增单条课程
function addCourse(course) {
  const courses = getCourses()
  courses.push(course)
  saveCourses(courses)
  return course
}
// 根据id修改指定课程的部分字段
function updateCourse(id, updates) {
  const courses = getCourses()
  const idx = courses.findIndex(c => c.id === id)
  if (idx !== -1) {
    courses[idx] = { ...courses[idx], ...updates }
    saveCourses(courses)
  }
  return courses
}
// 根据id删除课程
function deleteCourse(id) {
  const courses = getCourses().filter(c => c.id !== id)
  saveCourses(courses)
  return courses
}
// 通过课程id查询单条课程
function getCourseById(id) {
  return getCourses().find(c => c.id === id)
}
// 根据星期几筛选当天所有课程
function getCoursesByDay(dayOfWeek) {
  return getCourses().filter(c => Array.isArray(c.dayOfWeek) && c.dayOfWeek.includes(dayOfWeek))
}
// 获取全部作业列表
function getHomeworks() {
  return wx.getStorageSync(HOMEWORKS_KEY) || []
}
// 完整保存作业数组到本地存储
function saveHomeworks(homeworks) {
  wx.setStorageSync(HOMEWORKS_KEY, homeworks)
}
// 新增一条作业
function addHomework(homework) {
  const homeworks = getHomeworks()
  homeworks.push(homework)
  saveHomeworks(homeworks)
  return homework
}
// 根据id修改作业部分字段
function updateHomework(id, updates) {
  const homeworks = getHomeworks()
  const idx = homeworks.findIndex(h => h.id === id)
  if (idx !== -1) {
    homeworks[idx] = { ...homeworks[idx], ...updates }
    saveHomeworks(homeworks)
  }
  return homeworks
}
// 根据id删除作业
function deleteHomework(id) {
  const homeworks = getHomeworks().filter(h => h.id !== id)
  saveHomeworks(homeworks)
  return homeworks
}
// 切换作业完成状态（已完成/未完成互转）
function toggleHomeworkComplete(id) {
  const homeworks = getHomeworks()
  const item = homeworks.find(h => h.id === id)
  if (item) {
    item.completed = !item.completed
    saveHomeworks(homeworks)
  }
  return homeworks
}
// 根据课程id筛选该课程下所有作业
function getHomeworksByCourse(courseId) {
  return getHomeworks().filter(h => h.courseId === courseId)
}
// 获取全部日程计划
function getPlannings() {
  return wx.getStorageSync(PLANNINGS_KEY) || []
}
// 完整保存计划数组到本地存储
function savePlannings(plannings) {
  wx.setStorageSync(PLANNINGS_KEY, plannings)
}
// 新增一条日程计划
function addPlanning(planning) {
  const plannings = getPlannings()
  plannings.push(planning)
  savePlannings(plannings)
  return planning
}
// 根据id修改计划字段
function updatePlanning(id, updates) {
  const plannings = getPlannings()
  const idx = plannings.findIndex(p => p.id === id)
  if (idx !== -1) {
    plannings[idx] = { ...plannings[idx], ...updates }
    savePlannings(plannings)
  }
  return plannings
}
// 根据id删除计划
function deletePlanning(id) {
  const plannings = getPlannings().filter(p => p.id !== id)
  savePlannings(plannings)
  return plannings
}
// 获取全局配置设置
function getSettings() {
  return wx.getStorageSync(SETTINGS_KEY) || { defaultReminder: 15 }
}
// 保存修改后的系统配置
function saveSettings(settings) {
  wx.setStorageSync(SETTINGS_KEY, settings)
}

module.exports = {
  getCourses,
  saveCourses,
  addCourse,
  updateCourse,
  deleteCourse,
  getCourseById,
  getCoursesByDay,
  getHomeworks,
  saveHomeworks,
  addHomework,
  updateHomework,
  deleteHomework,
  toggleHomeworkComplete,
  getHomeworksByCourse,
  getPlannings,
  savePlannings,
  addPlanning,
  updatePlanning,
  deletePlanning,
  getSettings,
  saveSettings
}
