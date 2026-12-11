const storage = require('../../utils/storage.js')
const dateUtil = require('../../utils/date.js')

const FIXED_PLANS = [
  {
    id: 'fixed_work',
    title: '组件测试项目',
    desc: '学习 Vant Weapp 组件库，掌握各种按钮样式和交互',
    pagePath: '/pages/work/work',
    isFixed: true,
    icon: '📦',
    progress: 100,
    status: 'completed',
    statusLabel: '已完成',
    target: '2025-12-31',
    daysLeftText: '已完成'
  },
  {
    id: 'fixed_jiugongge',
    title: '九宫格项目',
    desc: '轮播图 + 九宫格导航，点击跳转商品列表子页面',
    pagePath: '/pages/jiugongge/jiugongge',
    isFixed: true,
    icon: '📱',
    progress: 100,
    status: 'completed',
    statusLabel: '已完成',
    target: '2025-12-31',
    daysLeftText: '已完成'
  },
  {
    id: 'fixed_xialashuaxin',
    title: '下拉刷新项目',
    desc: '实现下拉刷新功能，展示颜色列表数据',
    pagePath: '/pages/xialashuaxin/xialashuaxin',
    isFixed: true,
    icon: '🔄',
    progress: 100,
    status: 'completed',
    statusLabel: '已完成',
    target: '2025-12-31',
    daysLeftText: '已完成'
  },
  {
    id: 'fixed_summator',
    title: '求和器项目',
    desc: '输入两个数值进行求和计算和大小比较',
    pagePath: '/pages/summator/summator',
    isFixed: true,
    icon: '🧮',
    progress: 100,
    status: 'completed',
    statusLabel: '已完成',
    target: '2025-12-31',
    daysLeftText: '已完成'
  }
]

Page({
  data: {
    planningList: [],
    totalCount: 0,
    inProgressCount: 0,
    completedCount: 0,
    showAddModal: false,
    newPlanTitle: '',
    newPlanTarget: ''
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
    let plannings = storage.getPlannings()

    let inProgress = 0
    let completed = FIXED_PLANS.length
    const enriched = plannings.map(p => {
      if (p.progress >= 100) {
        completed++
        p.statusLabel = '已完成'
      } else if (p.progress > 0) {
        inProgress++
        p.statusLabel = '进行中'
      } else {
        p.statusLabel = '未开始'
      }
      const daysLeft = dateUtil.getDaysLeft(p.target)
      p.daysLeftText = daysLeft < 0 ? `已逾期 ${-daysLeft} 天` : `还剩 ${daysLeft} 天`
      return p
    })

    const allPlans = [...FIXED_PLANS, ...enriched]

    this.setData({
      planningList: allPlans,
      totalCount: plannings.length + FIXED_PLANS.length,
      inProgressCount: inProgress,
      completedCount: completed
    })
  },

  onProgressChange(e) {
    const id = e.detail.id
    const progress = Number(e.detail.value)
    const status = progress >= 100 ? 'completed' : progress > 0 ? 'in_progress' : 'pending'
    storage.updatePlanning(id, { progress, status })
    this.loadData()
  },

  onDelete(e) {
    const id = e.detail.id
    wx.showModal({
      title: '提示',
      content: '确认删除该规划？',
      success: (res) => {
        if (res.confirm) {
          storage.deletePlanning(id)
          wx.showToast({ title: '删除成功', icon: 'success' })
          this.loadData()
        }
      }
    })
  },

  onTapAdd() {
    const today = new Date()
    const defaultDate = dateUtil.formatDateForPicker(new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000))
    this.setData({
      showAddModal: true,
      newPlanTitle: '',
      newPlanTarget: defaultDate
    })
  },

  onTitleInput(e) {
    this.setData({ newPlanTitle: e.detail.value })
  },

  onDateChange(e) {
    this.setData({ newPlanTarget: e.detail.value })
  },

  onCancelAdd() {
    this.setData({ showAddModal: false })
  },

  onConfirmAdd() {
    const title = (this.data.newPlanTitle || '').trim()
    const target = this.data.newPlanTarget

    if (!title) {
      wx.showToast({ title: '请输入规划名称', icon: 'none' })
      return
    }
    if (!target) {
      wx.showToast({ title: '请选择目标日期', icon: 'none' })
      return
    }

    const newPlan = {
      id: dateUtil.generateId('plan'),
      title: title,
      target: target,
      progress: 0,
      status: 'in_progress'
    }
    storage.addPlanning(newPlan)
    this.setData({ showAddModal: false })
    wx.showToast({ title: '添加成功', icon: 'success' })
    this.loadData()
  },

  stopPropagation() {
  }
})
