// 获取今天是星期几
function getDayOfWeek() {
  const day = new Date().getDay()
  return day === 0 ? 7 : day
}
// 根据数字 1-7，返回对应的中文星期
function getDayName(dayNum) {
  const names = ['', '周一', '周二', '周三', '周四', '周五', '周六', '周日']
  return names[dayNum]
}
// 获取今天的日期，格式：YYYY-MM-DD
function getTodayDate() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
// 把日期对象格式化成 时:分
function formatTime(date) {
  const d = new Date(date)
  const h = String(d.getHours()).padStart(2, '0')
  const m = String(d.getMinutes()).padStart(2, '0')
  return `${h}:${m}`
}
//把日期字符串格式化成 YYYY-MM-DD
function formatDate(dateStr) {
  const d = new Date(dateStr)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
// 比较两个时间字符串大小
function timeCompare(t1, t2) {
  const [h1, m1] = t1.split(':').map(Number)
  const [h2, m2] = t2.split(':').map(Number)
  const v1 = h1 * 60 + m1
  const v2 = h2 * 60 + m2
  if (v1 < v2) return -1
  if (v1 > v2) return 1
  return 0
}
// 比较两个日期早晚
function dateCompare(d1, d2) {
  const date1 = new Date(d1)
  const date2 = new Date(d2)
  return date1 - date2
}
// 给课程数组 按上课时间 从小到大排序
function sortCoursesByTime(courses) {
  return [...courses].sort((a, b) => timeCompare(a.startTime, b.startTime))
}
// 生成唯一ID（用于课程、作业、计划的id）
function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`
}
// 计算截止日期 还有几天到期
function getDaysLeft(deadline) {
  const today = new Date(getTodayDate())
  const d = new Date(deadline)
  const diff = Math.floor((d - today) / (1000 * 60 * 60 * 24))
  return diff
}
// 日期格式化（给小程序时间选择器用）
function formatDateForPicker(date) {
  const d = new Date(date)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

module.exports = {
  getDayOfWeek,
  getDayName,
  getTodayDate,
  formatTime,
  formatDate,
  formatDateForPicker,
  timeCompare,
  dateCompare,
  sortCoursesByTime,
  generateId,
  getDaysLeft
}
