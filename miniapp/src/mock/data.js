/**
 * mock 数据 —— 严格对应《华町社区小程序 v3.1》设计文档
 * 注：文档未列明细的分类（护理/人力/物业）与补充短剧，按文档同构样式补齐
 */

/* 首页轮播 Banner（§3.1 ②） */
export const banners = [
  {
    id: 1,
    title: '社区健康义诊活动',
    desc: '本周六上午9点，社区卫生服务中心免费体检',
    target: 'community',
    category: 'nursing'
  },
  {
    id: 2,
    title: '社区家政服务节',
    desc: '首单立减30元，专业家政服务上门',
    target: 'community',
    category: 'housekeeping'
  }
]

/* 首页最新推荐（§3.1 ⑤，严格按表） */
export const recommendations = [
  {
    id: 1,
    title: '幸福晚年：老两口的温馨日常',
    type: 'drama',
    dramaId: 1,
    gradient: 'green-strong',
    icon: 'person',
    footer: '12集全',
    plays: 12000
  },
  {
    id: 2,
    title: '居家养老护理常识手册',
    type: 'article',
    gradient: 'blue',
    icon: 'file-text',
    footer: '文章 · 8分钟',
    plays: 0
  },
  {
    id: 3,
    title: '社区达人：王阿姨的手工花坊',
    type: 'drama',
    dramaId: 3,
    gradient: 'yellow',
    icon: 'star',
    footer: '短视频 · 5:30',
    plays: 16000
  },
  {
    id: 4,
    title: '老年健康饮食指南分享',
    type: 'article',
    gradient: 'pink',
    icon: 'heart',
    footer: '文章 · 5分钟',
    plays: 0
  }
]

/* 社区服务分类（§3.2.1 ②） */
export const serviceCategories = [
  { key: 'housekeeping', name: '家政' },
  { key: 'nursing', name: '护理' },
  { key: 'labor', name: '人力' },
  { key: 'property', name: '物业' }
]

/* 社区服务（§3.2.1 ③ 家政 5 项严格按表，其余分类同构补齐） */
export const services = [
  {
    id: 1,
    category: 'housekeeping',
    name: '上门打扫',
    icon: 'home',
    iconBg: '#4CAF50',
    desc: '专业保洁人员，全屋深度清洁',
    price: '80元/次',
    originalPrice: '120元/次',
    fullName: '上门打扫服务',
    intro:
      '专业保洁人员上门提供全屋深度清洁服务，包含厨房油烟机、卫生间、客厅地面等重点区域的清理消毒。使用环保清洁剂，安全放心。服务时长约2-3小时，可提前预约指定时间。',
    features: ['持证上岗', '环保清洁剂', '准时到达', '满意保障'],
    reviews: [
      { nick: '张阿姨', content: '打扫得很仔细，厨房油烟机清理干净了，下次还约。' },
      { nick: '李叔叔', content: '阿姨态度好，准时到达，整体很满意。' }
    ]
  },
  {
    id: 2,
    category: 'housekeeping',
    name: '上门做饭',
    icon: 'cooking-pot',
    iconBg: '#FF9800',
    desc: '持证厨师上门，口味可定制',
    price: '120元/次',
    originalPrice: '160元/次',
    fullName: '上门做饭服务',
    intro:
      '持证厨师上门为您烹饪家常美味，可根据您的口味和饮食禁忌定制菜单。食材新鲜采购，餐后清洁厨房。服务时长约2小时，适合家庭聚餐与日常开伙。',
    features: ['持证厨师', '口味定制', '食材代购', '餐后清洁'],
    reviews: [
      { nick: '王女士', content: '厨师手艺很好，家里老人小孩都爱吃，服务也贴心。' },
      { nick: '赵先生', content: '预约方便，菜品新鲜，值得推荐。' }
    ]
  },
  {
    id: 3,
    category: 'housekeeping',
    name: '衣物洗护',
    icon: 'shirt',
    iconBg: '#2196F3',
    desc: '上门取送，专业洗护护理',
    price: '50元/次起',
    originalPrice: '',
    fullName: '衣物洗护服务',
    intro:
      '专业洗衣工厂上门取送，提供干洗、水洗、熨烫、去渍等全流程洗护服务。贵重衣物（西装、羊绒、羽绒服等）单独护理，保护面料纤维。48小时内送回。',
    features: ['上门取送', '48小时送回', '贵重衣物专护', '破损保障'],
    reviews: [
      { nick: '陈阿姨', content: '取送都很准时，衣服洗得干净，熨烫平整。' }
    ]
  },
  {
    id: 4,
    category: 'housekeeping',
    name: '家电清洗',
    icon: 'washing-machine',
    iconBg: '#9C27B0',
    desc: '空调、油烟机等深度拆洗',
    price: '150元/次',
    originalPrice: '200元/次',
    fullName: '家电清洗服务',
    intro:
      '专业工程师上门深度拆洗空调、油烟机、洗衣机等家电，采用高温蒸汽+环保药剂双重清洁，除菌除味。拆装规范，清洗后现场验收。',
    features: ['深度拆洗', '高温杀菌', '现场验收', '质保30天'],
    reviews: [
      { nick: '刘先生', content: '师傅很专业，油烟机洗得跟新的一样。' }
    ]
  },
  {
    id: 5,
    category: 'housekeeping',
    name: '整理收纳',
    icon: 'package',
    iconBg: '#4CAF50',
    desc: '专业收纳师，定制整理方案',
    price: '200元/次',
    originalPrice: '',
    fullName: '整理收纳服务',
    intro:
      '专业收纳师上门，按空间动线和物品使用频率定制整理方案，完成全屋或局部收纳规划。提供收纳用品建议清单，整理后免费指导回访一次。',
    features: ['定制方案', '动线规划', '用品建议', '回访指导'],
    reviews: [
      { nick: '周女士', content: '收纳师很专业，衣帽间焕然一新，找东西方便多了。' }
    ]
  },
  {
    id: 6,
    category: 'nursing',
    name: '上门护理',
    icon: 'staff',
    iconBg: '#4CAF50',
    desc: '持证护工上门，基础护理服务',
    price: '100元/次',
    originalPrice: '',
    fullName: '上门护理服务',
    intro: '持证护工上门提供血压血糖监测、翻身拍背、助浴等基础护理服务，适合术后恢复与失能老人居家照护。',
    features: ['持证上岗', '健康监测', '护理记录'],
    reviews: []
  },
  {
    id: 7,
    category: 'nursing',
    name: '陪同就医',
    icon: 'location',
    iconBg: '#2196F3',
    desc: '全程陪诊挂号，代取报告',
    price: '88元/次',
    originalPrice: '',
    fullName: '陪同就医服务',
    intro: '专人陪同就诊，协助挂号、排队、取药、代取报告，全程记录医嘱并向家属反馈，老人就医更安心。',
    features: ['全程陪诊', '代取报告', '医嘱记录'],
    reviews: []
  },
  {
    id: 8,
    category: 'labor',
    name: '钟点工',
    icon: 'clock',
    iconBg: '#FF9800',
    desc: '灵活时段保洁，按小时计费',
    price: '60元/小时',
    originalPrice: '',
    fullName: '钟点工服务',
    intro: '灵活选择服务时段，2小时起约，提供日常保洁、做饭、看护等多项服务内容，按小时计费。',
    features: ['灵活时段', '按小时计费', '口碑优选'],
    reviews: []
  },
  {
    id: 9,
    category: 'labor',
    name: '保姆月嫂',
    icon: 'person',
    iconBg: '#F48FB1',
    desc: '住家/不住家可选，持证上岗',
    price: '200元/天',
    originalPrice: '',
    fullName: '保姆月嫂服务',
    intro: '专业家政人员提供住家/不住家保姆、月嫂、育儿嫂服务，全部持证上岗、实名认证，支持视频面试。',
    features: ['实名认证', '持证上岗', '可视频面试'],
    reviews: []
  },
  {
    id: 10,
    category: 'property',
    name: '物业报修',
    icon: 'gear',
    iconBg: '#9C27B0',
    desc: '水电维修，2小时响应',
    price: '免费',
    originalPrice: '',
    fullName: '物业报修服务',
    intro: '社区物业统一受理水电、门锁、管道等日常报修，2小时内上门，材料费按实收取。',
    features: ['2小时响应', '统一受理', '明码标价'],
    reviews: []
  },
  {
    id: 11,
    category: 'property',
    name: '快递代收',
    icon: 'inbox',
    iconBg: '#FF9800',
    desc: '代收代管，短信提醒',
    price: '免费',
    originalPrice: '',
    fullName: '快递代收服务',
    intro: '物业服务中心免费代收代管快递，到件短信提醒，凭取件码领取，大件可预约送货上门。',
    features: ['免费代收', '短信提醒', '取件码领取'],
    reviews: []
  },
  {
    id: 12,
    category: 'property',
    name: '物业缴费',
    icon: 'wallet',
    iconBg: '#2196F3',
    desc: '物业费在线缴纳',
    price: '在线缴费',
    originalPrice: '',
    fullName: '物业缴费服务',
    intro: '在线缴纳物业费、水电费，缴费记录实时可查，支持开具电子发票。',
    features: ['在线缴纳', '记录可查', '电子发票'],
    reviews: []
  }
]

/* AI 短剧（§3.3 ⑤ 前 2 项严格按表，其余同构补齐） */
export const dramaCategories = ['全部短剧', '家庭温情', '养老生活', '社区故事']

export const dramas = [
  {
    id: 1,
    title: '幸福晚年：老两口的温馨日子',
    category: '养老生活',
    episodes: 12,
    plays: 32000,
    likes: 12000,
    comments: 4390,
    gradient: 'green-strong',
    icon: 'person',
    videos: ['第1集 晨光里的早饭', '第2集 阳台上的花', '第3集 老花镜', '第4集 相册', '第5集 菜市场', '第6集 电话']
  },
  {
    id: 2,
    title: '邻里之间：楼道里的暖心故事',
    category: '社区故事',
    episodes: 5,
    plays: 28000,
    likes: 4260,
    comments: 0,
    gradient: 'blue',
    icon: 'person',
    videos: ['第1集 一盏灯', '第2集 隔壁的饺子', '第3集 电梯口', '第4集 门缝里的信', '第5集 大扫除']
  },
  {
    id: 3,
    title: '社区达人：王阿姨的手工花坊',
    category: '社区故事',
    episodes: 8,
    plays: 16000,
    likes: 6800,
    comments: 2150,
    gradient: 'yellow',
    icon: 'star',
    videos: ['第1集 第一束花', '第2集 旧毛衣', '第3集 花与邻居']
  },
  {
    id: 4,
    title: '孝心厨房：给爸妈的一顿饭',
    category: '家庭温情',
    episodes: 6,
    plays: 15000,
    likes: 6200,
    comments: 1870,
    gradient: 'pink',
    icon: 'heart',
    videos: ['第1集 红烧肉', '第2集 生日面', '第3集 一桌团圆']
  },
  {
    id: 5,
    title: '晨练的约定',
    category: '养老生活',
    episodes: 4,
    plays: 9800,
    likes: 3500,
    comments: 960,
    gradient: 'green-strong',
    icon: 'person',
    videos: ['第1集 太极拳', '第2集 老友记']
  },
  {
    id: 6,
    title: '社区食堂的晚宴',
    category: '社区故事',
    episodes: 10,
    plays: 21000,
    likes: 8900,
    comments: 3260,
    gradient: 'yellow',
    icon: 'star',
    videos: ['第1集 后厨', '第2集 拿手菜', '第3集 百家宴']
  },
  {
    id: 7,
    title: '回家的路',
    category: '家庭温情',
    episodes: 9,
    plays: 18000,
    likes: 7400,
    comments: 2800,
    gradient: 'blue',
    icon: 'person',
    videos: ['第1集 站台', '第2集 行李箱', '第3集 团圆饭']
  },
  {
    id: 8,
    title: '阳台上的花',
    category: '养老生活',
    episodes: 3,
    plays: 5600,
    likes: 1800,
    comments: 640,
    gradient: 'pink',
    icon: 'heart',
    videos: ['第1集 种子', '第2集 浇花']
  }
]

/* 教育服务（§3.4.1，4 项严格按表） */
export const educationServices = [
  {
    id: 1,
    name: '预约参观幼儿园',
    icon: 'eye',
    ringColor: '#4CAF50',
    iconColor: '#4CAF50',
    desc: '实地参观园区环境，了解教学理念',
    time: '每月15日、28日开放',
    price: '',
    free: true,
    fullName: '幼儿园预约参观',
    priceText: '免费',
    intro:
      '华町配套幼儿园每月定期开放参观日，家长可预约带孩子实地参观园区环境、了解教学理念和师资情况。参观当天有专人引导讲解，并安排亲子互动体验环节。',
    features: ['专业引导', '亲子互动', '免费参观']
  },
  {
    id: 2,
    name: '幼儿兴趣体验',
    icon: 'book',
    ringColor: '#FF9800',
    iconColor: '#FF9800',
    desc: '绘画、音乐、舞蹈等多种体验课',
    time: '每周六上午',
    price: '68元/节',
    free: false,
    fullName: '幼儿兴趣体验课',
    priceText: '68元/节',
    intro:
      '面向3-6岁幼儿开设绘画、音乐、舞蹈等兴趣体验课，小班教学，由专业幼儿教师授课，帮助孩子发现兴趣、快乐成长。',
    features: ['小班教学', '专业师资', '免费试听'],
    originalPrice: '88元/节'
  },
  {
    id: 3,
    name: '专升本辅导',
    icon: 'graduation-cap',
    ringColor: '#2196F3',
    iconColor: '#2196F3',
    desc: '学历提升，线上线下结合教学',
    time: '2026年秋季招生中',
    price: '2980元起',
    free: false,
    fullName: '专升本辅导课程',
    priceText: '2980元起',
    intro:
      '2026年秋季专升本辅导班招生中，线上线下结合教学，名师授课、真题精讲，助力学历提升。',
    features: ['名师授课', '线上线下结合', '真题精讲'],
    originalPrice: '3680元起'
  },
  {
    id: 4,
    name: '成人兴趣课程',
    icon: 'color',
    ringColor: '#9C27B0',
    iconColor: '#9C27B0',
    desc: '书法、国画、摄影、瑜伽等',
    time: '每周二/四晚',
    price: '880元/学期',
    free: false,
    blackPrice: true,
    fullName: '成人兴趣课程',
    priceText: '880元/学期',
    intro:
      '面向社区成人开设书法、国画、摄影、瑜伽等兴趣课程，每周二/四晚开课，丰富业余生活，结交同好。',
    features: ['课程丰富', '晚间授课', '小班教学'],
    originalPrice: ''
  }
]

/* 初始订单（§3.5 ③ 角标：社区订单 2、教育订单 1） */
export const initialOrders = [
  {
    id: 'HT20260810001',
    type: 'community',
    serviceId: 1,
    name: '上门打扫',
    status: '待服务',
    date: '2026年8月10日（周一）',
    time: '上午 09:00-12:00',
    address: '华町社区3栋502室',
    price: '80'
  },
  {
    id: 'HT20260720002',
    type: 'community',
    serviceId: 4,
    name: '家电清洗',
    status: '已完成',
    date: '2026年7月20日',
    time: '下午 13:00-17:00',
    address: '华町社区3栋502室',
    price: '150'
  },
  {
    id: 'HT20260801003',
    type: 'education',
    serviceId: 2,
    name: '幼儿兴趣体验',
    status: '待服务',
    date: '2026年8月15日（周六）',
    time: '上午 09:00-12:00',
    address: '华町社区3栋502室',
    price: '68'
  }
]

/* 支付记录（§4.3） */
export const initialPayments = [
  {
    id: 'P20260720001',
    name: '家电清洗',
    time: '2026-07-20 14:30',
    amount: 150,
    type: 'expense',
    method: '微信支付',
    orderNo: 'WX202607201430001234',
    tradeTime: '2026-07-20 14:30:26'
  },
  {
    id: 'P20260718002',
    name: '家政服务退款',
    time: '2026-07-18 09:12',
    amount: 30,
    type: 'refund',
    method: '原路退回',
    orderNo: 'RF2026071809120001',
    tradeTime: '2026-07-18 09:12:03'
  },
  {
    id: 'P20260701003',
    name: '上门打扫',
    time: '2026-07-01 10:05',
    amount: 80,
    type: 'expense',
    method: '微信支付',
    orderNo: 'WX202607011005005678',
    tradeTime: '2026-07-01 10:05:41'
  }
]

/* 消息通知（§4.8） */
export const initialNotifications = [
  {
    id: 1,
    type: 'activity',
    title: '社区家政服务节',
    content: '首单立减30元，优惠名额有限先到先得！',
    time: '2026-08-01 10:00',
    read: false
  },
  {
    id: 2,
    type: 'order',
    title: '预约成功提醒',
    content: '您的「上门打扫」预约已提交成功，请按时等待服务。',
    time: '2026-07-28 09:30',
    read: false
  },
  {
    id: 3,
    type: 'system',
    title: '版本更新公告',
    content: '华町社区 v2.1.0 已发布，新增AI短剧栏目，欢迎体验。',
    time: '2026-07-15 18:00',
    read: true
  }
]

/* 帮助与反馈 FAQ（§4.10） */
export const faqs = [
  { q: '如何预约社区服务？', a: '进入首页或社区服务页，选择需要的服务，点击「立即预约」，填写预约信息提交即可。' },
  { q: '预约后如何取消？', a: '进入「我的订单」页面，在待服务订单中点击「取消预约」即可。' },
  { q: '支付方式有哪些？', a: '目前支持微信支付，支付记录可在「个人中心-支付记录」中查看。' },
  { q: '如何联系客服？', a: '可在个人中心点击「联系客服」唤起微信客服会话，或前往物业服务中心咨询。' }
]

/* 视频播放页剧集列表补充 */
export const videoEpisodeNames = {
  1: ['第1集 晨光里的早饭', '第2集 阳台上的花', '第3集 老花镜', '第4集 相册', '第5集 菜市场', '第6集 电话'],
  2: ['第1集 一盏灯', '第2集 隔壁的饺子', '第3集 电梯口', '第4集 门缝里的信', '第5集 大扫除']
}

/* 文章详情（§3.1 ⑤ 文章类卡片跳转的详情页内容） */
export const articles = {
  2: {
    id: 2,
    title: '居家养老护理常识手册',
    footer: '文章 · 8分钟',
    time: '2026-08-01',
    gradient: 'blue',
    icon: 'file-text',
    paragraphs: [
      '随着老龄化社会的到来，居家养老成为越来越多家庭的选择。掌握基础的护理常识，不仅能让老人生活更舒适，也能让家人更安心。',
      '一、居家安全：家中地面应保持干燥防滑，走廊和卫生间安装扶手，夜间留一盏小夜灯。常用药品放置于固定位置，定期检查有效期。',
      '二、饮食照料：老年人饮食应清淡易消化，少盐少油，多吃蔬菜水果和优质蛋白。进食时注意细嚼慢咽，防止呛噎。',
      '三、日常护理：定期为老人监测血压、血糖并记录变化；卧床老人每两小时翻身拍背一次，预防压疮。',
      '四、心理关怀：多与老人交流陪伴，鼓励其参与社区活动。如发现老人情绪持续低落、记忆力明显下降，应及时就医咨询。'
    ]
  },
  4: {
    id: 4,
    title: '老年健康饮食指南分享',
    footer: '文章 · 5分钟',
    time: '2026-07-25',
    gradient: 'pink',
    icon: 'heart',
    paragraphs: [
      '合理饮食是老年人健康的基石。本指南结合营养学建议，为社区老年朋友提供日常饮食参考。',
      '一、食物多样：每天摄入12种以上食物，以谷类为主，粗细搭配，保证营养均衡。',
      '二、优质蛋白：每天保证一个鸡蛋、一杯牛奶，适量摄入鱼、禽、瘦肉、豆制品。',
      '三、控盐控油：每日食盐不超过5克，烹调油25-30克，少吃腌制和油炸食品。',
      '四、足量饮水：每天饮水1500-1700毫升，少量多次，白开水和淡茶为宜，避免含糖饮料。',
      '五、三餐规律：定时定量，不过饥过饱，晚餐宜清淡，睡前两小时避免进食。'
    ]
  }
}
