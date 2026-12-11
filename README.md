# 天道酬勤 · 学习规划小程序

一款面向大学生的微信小程序，用来管理课程表、作业和学习规划。它把所有数据保存在手机本地（`wx.setStorageSync`），不依赖后端服务器，打开即用。

---

## 一、项目概览

| 项目 | 说明 |
| --- | --- |
| 项目名称 | 天道酬勤·学习规划小程序 |
| 项目类型 | 微信原生小程序（无 uni-app、无 Taro 等跨端框架） |
| 主要功能 | 今日概览、周课表、作业管理、学习规划、课程增删 |
| 数据存储 | 微信本地缓存（`wx.setStorageSync` / `wx.getStorageSync`） |
| UI 组件库 | Vant Weapp 1.11.7（仅部分页面使用） |
| 基础库版本 | 3.16.1（见 `project.config.json` 的 `libVersion`） |
| 组件框架 | `glass-easel`（见 `app.json` 的 `componentFramework`） |
| 全局标题 | 「课程序列」（`app.json` 的 `navigationBarTitleText`），首页单独设为「天道酬勤」 |
| 版本号 | 1.0.0（`app.js` 的 `globalData.version`） |

---

## 二、功能总览

| 模块 | 已实现能力 | 所在页面 |
| --- | --- | --- |
| 今日概览 | 按当前星期筛选今日课程、统计待完成作业数、统计规划总数与已完成数、按时段显示问候语、三张轮播卡片可跳转 | `pages/index` |
| 周课表 | 周一到周日切换、按上课时间排序、下拉刷新、空状态引导添加课程 | `pages/schedule` |
| 作业管理 | 「待完成 / 已完成」双标签、倒计时与逾期提示、勾选完成、删除确认、下拉刷新 | `pages/homework` |
| 学习规划 | 统计三项指标、进度滑块实时保存、状态标签自动计算、新增规划弹窗、删除确认 | `pages/planning` |
| 课程详情 | 渐变头图、上课日标签、关联作业列表、作业勾选与删除、跳转添加作业 | `pages/course-detail` |
| 添加课程 | 课程名、教师、教室、起止时间、多选上课日、颜色选择、课前提醒下拉 | `pages/add-course` |
| 添加作业 | 关联课程选择、标题、描述、截止日期 | `pages/add-homework` |
| 练习页面 | 九宫格、商品分页列表、求和器、Vant 按钮示例、颜色下拉刷新 | `pages/jiugongge`、`pages/P2`、`pages/summator`、`pages/work`、`pages/xialashuaxin` |

---

## 三、页面结构

`app.json` 注册了 12 个页面，前 4 个进入底部 TabBar：

| # | 页面路径 | 导航标题 | TabBar | 使用组件 | 下拉刷新 |
| --- | --- | --- | --- | --- | --- |
| 1 | `pages/index/index` | 天道酬勤 | 首页 | 无 | 否 |
| 2 | `pages/schedule/schedule` | 我的课表 | 课表 | `course-card`、`empty-state` | 是 |
| 3 | `pages/homework/homework` | 作业管理 | 作业 | `homework-item`、`empty-state` | 是 |
| 4 | `pages/planning/planning` | 学习规划 | 规划 | `planning-card`、`empty-state` | 是 |
| 5 | `pages/course-detail/course-detail` | 课程详情 | 否 | 无 | 否 |
| 6 | `pages/add-course/add-course` | 添加课程 | 否 | `color-picker` | 否 |
| 7 | `pages/add-homework/add-homework` | 添加作业 | 否 | 无 | 否 |
| 8 | `pages/jiugongge/jiugongge` | 九宫格练习 | 否 | 无 | 是 |
| 9 | `pages/P2/P2` | 动态设置（取分类名） | 否 | 无 | 是 |
| 10 | `pages/summator/summator` | 加 法 器 | 否 | 无 | 否 |
| 11 | `pages/work/work` | 事件监听器+Vant组件 | 否 | `test1`、`test2`、`van-button` | 否 |
| 12 | `pages/xialashuaxin/xialashuaxin` | 下拉刷新 | 否 | 无 | 是 |

### TabBar 配置

| 位置 | 文字 | 默认图标 | 选中图标 |
| --- | --- | --- | --- |
| 1 | 首页 | `images/tabbar/firstpage.png` | `firstpage_active.png` |
| 2 | 课表 | `images/tabbar/schedule.png` | `schedule_active.png` |
| 3 | 作业 | `images/tabbar/homework.png` | `homework_active.png` |
| 4 | 规划 | `images/tabbar/planning.png` | `planning_active.png` |

TabBar 文字默认色 `#999999`，选中色 `#45B7D1`，背景白色。

### 页面跳转关系

```
首页(swiper 卡片 / 统计卡 / 今日课程)
  ├─ switchTab → 课表 / 作业 / 规划（TabBar 页面）
  ├─ navigateTo → 课程详情?id=课程id → 添加作业?courseId=课程id
  └─ navigateTo → 添加课程
课表 → 课程详情 → 添加作业
规划 → 四个固定练习页（work / jiugongge / xialashuaxin / summator）
九宫格 → 商品列表 P2?id=分类id&name=分类名
```

---

## 四、目录结构

```
天道酬勤·学习规划小程序/
├── app.js                     全局逻辑：首次启动注入示例数据
├── app.json                   页面注册、窗口样式、全局组件、TabBar
├── app.wxss                   全局基础样式（page、button、image 重置）
├── sitemap.json               索引规则（全部页面允许）
├── project.config.json        开发者工具项目配置
├── project.private.config.json 个人本地配置
├── package.json               npm 依赖（@vant/weapp）
├── components/                7 个自定义组件
│   ├── course-card/           课程卡片
│   ├── homework-item/         作业条目
│   ├── planning-card/         规划卡片
│   ├── empty-state/           通用空状态
│   ├── color-picker/          颜色选择器
│   ├── test1/                 计数上限演示组件
│   └── test2/                 属性监听器演示组件
├── pages/                     12 个页面
├── utils/
│   ├── constants.js           颜色、星期、提醒选项、默认示例数据
│   ├── date.js                日期与时间工具
│   ├── storage.js             本地存储统一读写层
│   ├── tool1.wxs              手机号分段格式化
│   └── mm.wxs                 字符串转小写
├── images/                    22 张图片
│   ├── banner/                首页轮播图 3 张
│   ├── common/                空状态图 3 张、功能图标 8 张
│   └── tabbar/                TabBar 图标 8 张（4 组常态 + 选中）
├── miniprogram_npm/           已构建的 npm 包（Vant Weapp）
├── node_modules/              依赖源码
└── .uploads/                  开发者工具上传临时目录（当前为空）
```

---

## 五、技术栈

| 技术 | 版本 / 说明 | 用途 |
| --- | --- | --- |
| 微信小程序原生框架 | 基础库 3.16.1，`style: v2` | 页面、组件、生命周期 |
| WXML / WXSS | 模板语法 `wx:for`、`wx:if`、`catchtap`、`rpx` 单位 | 结构与样式 |
| WXS | `tool1.wxs`、`mm.wxs` | 模板内做字符串处理，避免写在 JS 里 |
| Vant Weapp | 1.11.7 | `van-button` 等组件，仅演示页使用 |
| 本地缓存 API | `wx.getStorageSync` / `wx.setStorageSync` | 全部业务数据持久化 |
| `wx.request` | 请求 itheima 教学接口 | 九宫格、商品分页、颜色列表三个练习页 |
| npm 构建 | 开发者工具「构建 npm」 | 生成 `miniprogram_npm` |

---

## 六、快速开始

### 1. 导入项目

1. 打开微信开发者工具，选择「导入项目」。
2. 目录选择本项目根目录。
3. AppID 使用 `project.config.json` 中已填写的小程序 AppID，或改用你自己的 AppID / 测试号。

### 2. 构建 npm（首次运行必做）

Vant 组件依赖 `miniprogram_npm`。如果该目录缺失或版本不一致：

1. 在项目根目录执行 `npm install`。
2. 开发者工具菜单：工具 → 构建 npm。

### 3. 编译运行

点击「编译」即可。首次启动时 `app.js` 会检查本地缓存，为空则写入示例数据（17 门课程、5 项作业、2 项规划），控制台会打印一行统计日志。

### 4. 练习页的网络请求

`jiugongge`、`P2`、`xialashuaxin` 三个页面会请求 `https://applet-base-api-t.itheima.net`。该域名是教学用测试接口，不是本项目所有。开发阶段可在「详情 → 本地设置」勾选「不校验合法域名」；若要真机预览，需要在微信公众平台配置 request 合法域名，否则请求会被拦截。

### 5. 运行前需替换的配置

项目本身不含任何密钥，只有一处账号标识需要替换，否则无法真机预览或上传代码。

| 配置项 | 位置 | 是否必需 | 说明 |
| --- | --- | --- | --- |
| 小程序 AppID | `project.config.json` 的 `appid` | 真机运行 / 上传时必需 | 当前为作者本人的 AppID（`wxde74...`）。请替换成你自己的 AppID，或在导入时选择「测试号」 |
| 项目名称 | `project.private.config.json` 的 `projectname` | 可选 | 个人本地显示名，已被 `.gitignore` 排除 |
| 合法域名 | 微信公众平台 → 开发管理 | 真机预览练习页时必需 | 把 `applet-base-api-t.itheima.net` 加入 request 合法域名，或仅在开发者工具中关闭域名校验 |

项目不含后端与云开发，不需要填写任何 API Key。课程、作业、规划全部存在手机本地缓存，卸载小程序即清空。

---

## 七、数据模型

### 1. 课程 Course

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | String | 唯一标识，格式 `course_时间戳_随机数` |
| `name` | String | 课程名称，必填 |
| `teacher` | String | 授课教师，可空 |
| `classroom` | String | 教室，可空 |
| `dayOfWeek` | Number[] | 上课日，1~7 对应周一到周日，可多选 |
| `startTime` | String | 上课时间，`HH:mm` |
| `endTime` | String | 下课时间，`HH:mm` |
| `color` | String | 卡片主色，取自 8 色板 |
| `reminders` | Number | 课前提醒分钟数，0/5/10/15/30/60 |

```json
{
  "id": "course_rwd_practice",
  "name": "响应式Web设计实践",
  "teacher": "廖渝磊",
  "classroom": "致远楼105",
  "dayOfWeek": [1],
  "startTime": "14:00",
  "endTime": "15:35",
  "color": "#FF6B6B",
  "reminders": 15
}
```

### 2. 作业 Homework

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | String | 唯一标识，格式 `hw_时间戳_随机数` |
| `courseId` | String | 关联课程 id |
| `title` | String | 作业标题，必填 |
| `description` | String | 作业描述，可空 |
| `deadline` | String | 截止日期，`YYYY-MM-DD` |
| `completed` | Boolean | 是否已完成 |

页面渲染时会额外加三个计算字段：`courseName`、`courseColor`（由 `courseId` 查课程得到）、`daysLeft` 与 `deadlineText`。

### 3. 规划 Planning

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | String | 唯一标识，格式 `plan_时间戳_随机数` |
| `title` | String | 规划名称，最多 20 字 |
| `target` | String | 目标日期，`YYYY-MM-DD` |
| `progress` | Number | 进度 0~100，滑块步长 5 |
| `status` | String | `pending` / `in_progress` / `completed` |

`statusLabel`（未开始 / 进行中 / 已完成）与 `daysLeftText`（还剩 N 天 / 已逾期 N 天）在 `planning.js` 的 `loadData()` 中按进度和日期实时计算，不写入存储。

### 4. 设置 Settings

默认值 `{ defaultReminder: 15 }`。`storage.js` 提供了 `getSettings()` 与 `saveSettings()`，但当前没有任何页面调用它们。

### 5. 存储键

| 键名 | 内容 | 写入位置 |
| --- | --- | --- |
| `courses` | 课程数组 | `app.js` 首次启动、`storage.addCourse` |
| `homeworks` | 作业数组 | `app.js` 首次启动、`storage.addHomework` 等 |
| `plannings` | 规划数组 | `app.js` 首次启动、`storage.addPlanning` |
| `settings` | 设置对象 | 暂无调用方 |

---

## 八、工具层说明

### 1. `utils/storage.js`

所有读写都走这一层，页面不直接调用 `wx.setStorageSync`。共 20 个方法：

| 分类 | 方法 | 作用 |
| --- | --- | --- |
| 课程 | `getCourses()` | 读取全部课程 |
| 课程 | `saveCourses(list)` | 整体覆盖保存 |
| 课程 | `addCourse(course)` | 追加一条 |
| 课程 | `updateCourse(id, updates)` | 按 id 合并字段（**当前未调用**） |
| 课程 | `deleteCourse(id)` | 按 id 删除 |
| 课程 | `getCourseById(id)` | 查单条 |
| 课程 | `getCoursesByDay(day)` | 按星期筛选 |
| 作业 | `getHomeworks()` | 读取全部作业 |
| 作业 | `saveHomeworks(list)` | 整体覆盖保存 |
| 作业 | `addHomework(hw)` | 追加一条 |
| 作业 | `updateHomework(id, updates)` | 按 id 合并字段（**当前未调用**） |
| 作业 | `deleteHomework(id)` | 按 id 删除 |
| 作业 | `toggleHomeworkComplete(id)` | 完成状态取反 |
| 作业 | `getHomeworksByCourse(courseId)` | 按课程筛选 |
| 规划 | `getPlannings()` | 读取全部规划 |
| 规划 | `savePlannings(list)` | 整体覆盖保存（**当前未调用**） |
| 规划 | `addPlanning(plan)` | 追加一条 |
| 规划 | `updatePlanning(id, updates)` | 按 id 合并字段 |
| 规划 | `deletePlanning(id)` | 按 id 删除 |
| 设置 | `getSettings()` / `saveSettings()` | 读写设置项（**当前未调用**） |

### 2. `utils/date.js`

| 方法 | 返回 / 作用 |
| --- | --- |
| `getDayOfWeek()` | 今天星期几，周日返回 7 |
| `getDayName(n)` | 数字转「周一」…「周日」 |
| `getTodayDate()` | 今天日期 `YYYY-MM-DD` |
| `formatTime(date)` | 日期转 `HH:mm` |
| `formatDate(str)` | 任意日期字符串转 `YYYY-MM-DD` |
| `formatDateForPicker(date)` | 供日期选择器使用的 `YYYY-MM-DD` |
| `timeCompare(t1, t2)` | 比较 `HH:mm` 大小，返回 -1 / 0 / 1 |
| `dateCompare(d1, d2)` | 两日期相减的时间差 |
| `sortCoursesByTime(list)` | 按上课时间升序，返回新数组 |
| `generateId(prefix)` | 生成 `前缀_时间戳_随机数` |
| `getDaysLeft(deadline)` | 距截止日还有几天，逾期为负数 |

### 3. `utils/constants.js`

提供 `COURSE_COLORS`（8 色）、`WEEK_DAYS`（7 项）、`REMINDER_OPTIONS`（6 档）、`DEFAULT_COURSES`（17 门）、`DEFAULT_HOMEWORKS`（5 条）、`DEFAULT_PLANNINGS`（2 条）。

### 4. WXS

| 文件 | 方法 | 用途 |
| --- | --- | --- |
| `tool1.wxs` | `splitPhone(str)` | 11 位手机号格式化为 `138-8888-8888`，长度不符时原样返回并加后缀 |
| `mm.wxs` | `toLower(str)` | 字符串转小写 |

---

## 九、自定义组件

| 组件 | 属性（properties） | 事件（triggerEvent） | 说明 |
| --- | --- | --- | --- |
| `course-card` | `course: Object` | 无（由父级 `bindtap` 接管） | 左侧色条 + 课程名 + 教师 + 时间 + 教室；教师或教室为空时隐藏对应行，时间行始终显示 |
| `homework-item` | `item: Object` | `togglecomplete`、`delete` | 左侧勾选框、课程色标签、截止倒计时、描述、删除按钮 |
| `planning-card` | `item: Object` | `progresschange`、`delete` | 普通规划显示进度条、滑块（0~100，步长 5）、目标日期、删除；`isFixed` 为真时改为「图标 + 标题 + 描述 + 箭头」的入口样式并支持点击跳转 |
| `empty-state` | `image`、`text`、`buttonText` | `onbutton` | 通用空状态，三个属性都为空时只显示文字 |
| `color-picker` | `colors`、`selected` | `change` | 8 个色块单选，选中的加 `active` 类 |
| `test1` | `max: Number`（默认 10） | 无 | 计数加一，达到上限后停止，并用 Toast 显示当前值 |
| `test2` | 无 | 无 | 通过 `observers` 监听 `n1,n2`，自动计算 `sum` |

`test2` 在 `app.json` 中注册为全局组件（`my-test2`），`test1` 与 `van-button` 在 `work.json` 中局部注册。

---

## 十、页面实现要点

### 1. 首页 `pages/index`

- `onLoad` 与 `onShow` 都调用 `loadData()`，从其他页面返回时数据会自动刷新。
- 问候语按小时判断：0–5 凌晨好、6–11 早上好、12–13 中午好、14–17 下午好、其余晚上好。
- 三张轮播卡片是数据驱动的：课程数、待完成作业数、规划完成情况分别拼成标题，点击统一用 `wx.switchTab` 跳转。
- 轮播参数：4 秒自动切换、500 毫秒动画、循环播放、显示指示点。
- 支持分享，`onShareAppMessage` 指定了标题、路径与外链封面图。

### 2. 课表 `pages/schedule`

- 顶部 7 个日期标签，默认选中「今天」；`onShow` 时保留用户当前选中项，不重置。
- 课程按 `startTime` 升序排列，列表项交给 `course-card` 渲染。
- 下拉刷新重新统计课程总数并刷新当天列表。

### 3. 作业 `pages/homework`

- 一次读取全部作业，再关联课程表补上 `courseName`、`courseColor`。
- 「待完成」按截止日期升序（最紧急在前），「已完成」按截止日期降序。
- `daysLeft < 0` 显示「已逾期 N 天」并标红，否则显示「还剩 N 天」。
- 勾选完成、删除都会写回存储并重新渲染；删除前有 `wx.showModal` 二次确认。

### 4. 规划 `pages/planning`

- 页面顶部固定在 `FIXED_PLANS` 里的 4 个已完成练习入口：组件测试、九宫格、下拉刷新、求和器，因此 `totalCount` 等于「存储规划数 + 4」。
- 状态由进度推导：`>= 100` 已完成，`> 0` 进行中，等于 0 未开始。
- 滑块 `bindchange` 后立即写库并重算统计。
- 新增规划用页内弹窗（非 Vant Dialog）：名称必填、目标日期必填，日期默认取 7 天后。

### 5. 课程详情 `pages/course-detail`

- 通过 `options.id` 取课程；查不到时提示「课程不存在」并在 800 毫秒后返回。
- 顶部头图用课程主色生成渐变：`linear-gradient(135deg, 色值 0%, 色值dd 100%)`。
- 删除课程时会同时删除该课程下所有作业（先删课程，再过滤作业后整体保存）。
- 「编辑」按钮目前只弹出「编辑功能暂未实现」的 Toast。

### 6. 添加课程 `pages/add-course`

- 默认值：颜色 `#FF6B6B`、提醒 15 分钟、时间 09:00–10:30。
- 提交前三重校验：课程名不能为空、至少选一个上课日、下课时间必须晚于上课时间。
- 成功后 Toast 提示，800 毫秒后 `wx.navigateBack()` 返回上一页。

### 7. 添加作业 `pages/add-homework`

- 从课程详情进入时通过 `courseId` 参数预选课程；直接进入时默认选中第一门课。
- 截止日期默认今天。
- 校验：标题必填、必须有关联课程、截止日期必填。

### 8. 练习页

| 页面 | 数据来源 | 关键逻辑 |
| --- | --- | --- |
| `jiugongge` | `https://applet-base-api-t.itheima.net/slides` 与 `/categories` | 轮播 + 九宫格，点击进入 P2 并携带 `id`、`name` |
| `P2` | `/categories/{id}/shops` | `_page` / `_limit` 分页，总数取自响应头 `X-Total-Count`，触底加载下一页并判断「数据加载完」 |
| `xialashuaxin` | `https://applet-base-api-t.itheima.net/api/color` | 触底追加颜色，用 `isloading` 防重复请求 |
| `summator` | 无 | 两个输入框求和、比较大小，变量存在页面级闭包中 |
| `work` | 无 | 集中展示 `van-button` 的各种样式与 `test1`、`test2` 组件 |

---

## 十一、业务规则汇总

| 规则 | 具体实现 |
| --- | --- |
| 星期编号 | 周一 = 1 … 周日 = 7，`getDayOfWeek()` 把 `getDay()` 返回的 0 转成 7 |
| 时间比较 | 统一转成「小时 × 60 + 分钟」再比大小 |
| 逾期判定 | `getDaysLeft` 用今天零点与截止日期相减后向下取整，小于 0 即逾期 |
| ID 生成 | `前缀_Date.now()_0~9999 随机整数`，同毫秒内仍有极小概率重复 |
| 课程排序 | 只按 `startTime` 升序，不比较 `endTime` |
| 规划状态 | 优先级：进度 100 → 已完成；进度 > 0 → 进行中；否则未开始 |
| 删除联动 | 删除课程时同步删除其下全部作业 |
| 输入长度 | 规划名称 `maxlength="20"`，其余输入框未限制长度 |

---

## 十二、已知问题与限制

| 问题 | 表现 | 建议 |
| --- | --- | --- |
| 提醒只是字段 | 课程保存了 `reminders`，但没有调用订阅消息或本地通知，不会真的提醒 | 接入 `wx.requestSubscribeMessage` + 服务端定时推送，或改为日历提醒 |
| 数据不跨设备 | 全部存在本地缓存，换手机、清缓存即丢失 | 需要备份时接云开发数据库或自建后端 |
| 首页统计口径 | 变量名叫 `todayHomeworkCount`，实际统计的是「全部未完成作业」，不按今天过滤 | 改名为 `pendingHomeworkCount`，或按截止日期过滤 |
| 新增规划状态 | 新建时 `status` 写 `in_progress`，但进度为 0，界面显示「未开始」且不计入「进行中」 | 新建时直接写 `pending`，保持一致 |
| 编辑课程未实现 | 课程详情「编辑」只弹提示 | 复用 `storage.updateCourse`，新增编辑页 |
| 未使用的接口 | `updateCourse`、`updateHomework`、`savePlannings`、`getSettings`、`saveSettings` 已定义但无调用 | 补齐编辑与设置页，或清理 |
| 练习页依赖外部接口 | 三个页面请求 itheima 测试域名，接口下线或多端受限时页面空白 | 换成本地 mock 数据或自有接口 |
| 下拉刷新不重新拉数据 | `xialashuaxin` 的 `onPullDownRefresh` 只调用 `stopPullDownRefresh` | 补上清空列表并重新请求 |
| 金额/数字输入 | 求和器用 `Number()` 转换，空输入会得到 `NaN` | 增加空值与非法字符校验 |
| 组件样式局限 | `planning-card` 的滑块颜色写死 `#45B7D1`，不跟随课程主色 | 抽成属性传入 |
| 图片体积 | `images` 共 22 张，部分 Banner 超过 200 KB | 压缩后改用 WebP |
| 目录残留 | `.uploads` 是开发者工具的上传临时目录，当前为空 | 可删除或加入忽略 |

---

## 十三、后续可扩展方向

1. 数据同步：接入微信云开发，实现多设备同步与数据备份。
2. 通知提醒：用订阅消息做真正的课前提醒，支持按课程单独设置。
3. 课表能力：增加周次（单双周）、学期起始日、按教学周滚动显示。
4. 作业能力：增加优先级、附件、按课程筛选、逾期统计。
5. 规划能力：增加子任务拆解、每日打卡、进度趋势图。
6. 数据导入：支持从 Excel 或教务系统截图批量导入课程。
7. 深色模式：基于 `prefers-color-scheme` 或自建主题变量适配夜间使用。
8. 代码整理：把 5 个练习页移出主包或单独归档，减小发布体积。

---

## 十四、更新记录

| 日期 | 内容 |
| --- | --- |
| 2026-12-12 | 新增本 README，梳理页面结构、数据模型、组件与工具层、业务规则及已知问题 |