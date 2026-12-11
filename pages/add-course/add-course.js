const storage = require('../../utils/storage.js')
const dateUtil = require('../../utils/date.js')

Page({
  data: {
    name: '',
    teacher: '',
    classroom: '',
    startTime: '09:00',
    endTime: '10:30',
    selectedColor: '#FF6B6B',
    reminders: 15,
    weekDays: [
      { value: 1, label: '周一', checked: false },
      { value: 2, label: '周二', checked: false },
      { value: 3, label: '周三', checked: false },
      { value: 4, label: '周四', checked: false },
      { value: 5, label: '周五', checked: false },
      { value: 6, label: '周六', checked: false },
      { value: 7, label: '周日', checked: false }
    ],
    reminderOptions: [
      { value: 0, label: '不提醒' },
      { value: 5, label: '提前5分钟' },
      { value: 10, label: '提前10分钟' },
      { value: 15, label: '提前15分钟' },
      { value: 30, label: '提前30分钟' },
      { value: 60, label: '提前1小时' }
    ],
    courseColors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2']
  },

  onInputName(e) {
    this.setData({ name: e.detail.value })
  },

  onInputTeacher(e) {
    this.setData({ teacher: e.detail.value })
  },

  onInputClassroom(e) {
    this.setData({ classroom: e.detail.value })
  },

  onStartTimeChange(e) {
    this.setData({ startTime: e.detail.value })
  },

  onEndTimeChange(e) {
    this.setData({ endTime: e.detail.value })
  },

  onTapDay(e) {
    const idx = Number(e.currentTarget.dataset.idx)
    const weekDays = [...this.data.weekDays]
    weekDays[idx].checked = !weekDays[idx].checked
    this.setData({ weekDays })
  },

  onColorChange(e) {
    this.setData({ selectedColor: e.detail.color })
  },

  onReminderChange(e) {
    this.setData({ reminders: Number(e.detail.value) })
  },

  onSubmit() {
    if (!this.data.name.trim()) {
      wx.showToast({ title: '请输入课程名称', icon: 'none' })
      return
    }

    const selectedDays = this.data.weekDays.filter(d => d.checked).map(d => d.value)
    if (selectedDays.length === 0) {
      wx.showToast({ title: '请至少选择一个上课日', icon: 'none' })
      return
    }

    if (dateUtil.timeCompare(this.data.startTime, this.data.endTime) >= 0) {
      wx.showToast({ title: '下课时间需晚于上课时间', icon: 'none' })
      return
    }

    const newCourse = {
      id: dateUtil.generateId('course'),
      name: this.data.name.trim(),
      teacher: this.data.teacher.trim(),
      classroom: this.data.classroom.trim(),
      dayOfWeek: selectedDays,
      startTime: this.data.startTime,
      endTime: this.data.endTime,
      color: this.data.selectedColor,
      reminders: this.data.reminders
    }

    storage.addCourse(newCourse)
    wx.showToast({ title: '添加成功', icon: 'success' })
    setTimeout(() => {
      wx.navigateBack()
    }, 800)
  }
})
