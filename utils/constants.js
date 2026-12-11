const COURSE_COLORS = [
  '#FF6B6B',
  '#4ECDC4',
  '#45B7D1',
  '#FFA07A',
  '#98D8C8',
  '#F7DC6F',
  '#BB8FCE',
  '#85C1E2'
]

const WEEK_DAYS = [
  { value: 1, label: '周一' },
  { value: 2, label: '周二' },
  { value: 3, label: '周三' },
  { value: 4, label: '周四' },
  { value: 5, label: '周五' },
  { value: 6, label: '周六' },
  { value: 7, label: '周日' }
]

const REMINDER_OPTIONS = [
  { value: 0, label: '不提醒' },
  { value: 5, label: '提前5分钟' },
  { value: 10, label: '提前10分钟' },
  { value: 15, label: '提前15分钟' },
  { value: 30, label: '提前30分钟' },
  { value: 60, label: '提前1小时' }
]

const DEFAULT_COURSES = [
  {
    id: 'course_rwd_practice',
    name: '响应式Web设计实践',
    teacher: '廖渝磊',
    classroom: '致远楼105',
    dayOfWeek: [1],
    startTime: '14:00',
    endTime: '15:35',
    color: '#FF6B6B',
    reminders: 15
  },
  {
    id: 'course_scratch',
    name: 'Scratch动画游戏与创意设计',
    teacher: '李秋璇',
    classroom: '致远楼103',
    dayOfWeek: [1],
    startTime: '15:50',
    endTime: '17:25',
    color: '#4ECDC4',
    reminders: 15
  },
  {
    id: 'course_rwd',
    name: '响应式Web设计',
    teacher: '廖渝磊',
    classroom: '致远楼304',
    dayOfWeek: [1],
    startTime: '18:50',
    endTime: '20:35',
    color: '#45B7D1',
    reminders: 15
  },
  {
    id: 'course_miniapp_tue',
    name: '微信小程序开发',
    teacher: '余欣',
    classroom: '弘义楼501',
    dayOfWeek: [2],
    startTime: '14:00',
    endTime: '15:35',
    color: '#BB8FCE',
    reminders: 15
  },
  {
    id: 'course_pbl_tue',
    name: 'PBL项目实践4/5',
    teacher: '蒲瑞',
    classroom: '致远楼105',
    dayOfWeek: [2],
    startTime: '15:50',
    endTime: '17:25',
    color: '#FFA07A',
    reminders: 15
  },
  {
    id: 'course_network',
    name: '计算机网络基础',
    teacher: '蔡波',
    classroom: '致远楼310',
    dayOfWeek: [2],
    startTime: '18:50',
    endTime: '20:35',
    color: '#98D8C8',
    reminders: 15
  },
  {
    id: 'course_miniapp_wed',
    name: '微信小程序开发',
    teacher: '余欣',
    classroom: '弘义楼501',
    dayOfWeek: [3],
    startTime: '10:05',
    endTime: '11:40',
    color: '#BB8FCE',
    reminders: 15
  },
  {
    id: 'course_pbl_wed',
    name: 'PBL项目实践4/5',
    teacher: '蒲瑞',
    classroom: '弘义楼西504',
    dayOfWeek: [3],
    startTime: '14:00',
    endTime: '15:35',
    color: '#FFA07A',
    reminders: 15
  },
  {
    id: 'course_java_practice',
    name: 'Java程序设计实践',
    teacher: '蒋雨芮',
    classroom: '弘义楼306',
    dayOfWeek: [3],
    startTime: '15:50',
    endTime: '17:25',
    color: '#F7DC6F',
    reminders: 15
  },
  {
    id: 'course_java',
    name: 'Java程序设计',
    teacher: '蒋雨芮',
    classroom: '弘义楼306',
    dayOfWeek: [3],
    startTime: '18:50',
    endTime: '20:35',
    color: '#85C1E2',
    reminders: 15
  },
  {
    id: 'course_employment',
    name: '大学生就业基础与实践',
    teacher: '徐小凤',
    classroom: '致远楼107',
    dayOfWeek: [4],
    startTime: '08:15',
    endTime: '09:50',
    color: '#FF6B6B',
    reminders: 15
  },
  {
    id: 'course_policy',
    name: '形势与政策(四)',
    teacher: '魏倩茹',
    classroom: '致远楼104',
    dayOfWeek: [4],
    startTime: '10:05',
    endTime: '11:40',
    color: '#4ECDC4',
    reminders: 15
  },
  {
    id: 'course_innovation',
    name: '大学生创新创业实务',
    teacher: '刘中毅',
    classroom: '致远楼103',
    dayOfWeek: [4],
    startTime: '18:50',
    endTime: '20:35',
    color: '#45B7D1',
    reminders: 15
  },
  {
    id: 'course_web_practice',
    name: 'Web前端框架技术实践',
    teacher: '武鑫林',
    classroom: '弘义楼西506',
    dayOfWeek: [5],
    startTime: '10:05',
    endTime: '11:40',
    color: '#BB8FCE',
    reminders: 15
  },
  {
    id: 'course_web',
    name: 'Web前端框架技术',
    teacher: '武鑫林',
    classroom: '致远楼104',
    dayOfWeek: [5],
    startTime: '14:00',
    endTime: '15:35',
    color: '#FFA07A',
    reminders: 15
  },
  {
    id: 'course_hybrid',
    name: '移动混合开发',
    teacher: '李佳芮',
    classroom: '致远楼310',
    dayOfWeek: [5],
    startTime: '15:50',
    endTime: '17:25',
    color: '#98D8C8',
    reminders: 15
  },
  {
    id: 'course_hybrid_practice',
    name: '移动混合开发实践',
    teacher: '李佳芮',
    classroom: '致远楼310',
    dayOfWeek: [5],
    startTime: '18:50',
    endTime: '20:35',
    color: '#F7DC6F',
    reminders: 15
  }
]

const DEFAULT_HOMEWORKS = [
  {
    id: 'hw_miniapp_1',
    courseId: 'course_miniapp_wed',
    title: '小程序开发作业一',
    description: '完成项目基础框架搭建',
    deadline: '2026-06-28',
    completed: false
  },
  {
    id: 'hw_java_1',
    courseId: 'course_java',
    title: 'Java程序设计作业',
    description: '完成课后编程练习题',
    deadline: '2026-06-30',
    completed: false
  },
  {
    id: 'hw_web_1',
    courseId: 'course_web',
    title: '前端框架技术作业',
    description: '完成组件开发练习',
    deadline: '2026-06-27',
    completed: false
  },
  {
    id: 'hw_rwd_1',
    courseId: 'course_rwd_practice',
    title: '响应式Web设计作业',
    description: '完成响应式布局练习',
    deadline: '2026-06-25',
    completed: false
  },
  {
    id: 'hw_network_1',
    courseId: 'course_network',
    title: '计算机网络基础作业',
    description: '完成TCP/IP协议相关习题',
    deadline: '2026-06-29',
    completed: false
  }
]

const DEFAULT_PLANNINGS = [
  {
    id: 'plan_demo_1',
    title: '完成高数第三章复习',
    target: '2026-06-30',
    progress: 60,
    status: 'in_progress'
  },
  {
    id: 'plan_demo_2',
    title: '背完英语单词 500 个',
    target: '2026-06-28',
    progress: 30,
    status: 'in_progress'
  }
]

module.exports = {
  COURSE_COLORS,
  WEEK_DAYS,
  REMINDER_OPTIONS,
  DEFAULT_COURSES,
  DEFAULT_HOMEWORKS,
  DEFAULT_PLANNINGS
}
