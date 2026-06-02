export const categories = [
  { id: '1', name: '水果', emoji: '🍎', color: '#FFE8E8', subColor: '#FF6B6B' },
  { id: '2', name: '蔬菜', emoji: '🥦', color: '#E8F5E9', subColor: '#4CAF50' },
  { id: '3', name: '肉类', emoji: '🥩', color: '#FFF3E0', subColor: '#FF9800' },
  { id: '4', name: '蛋品', emoji: '🥚', color: '#FFFDE7', subColor: '#FFC107' },
  { id: '5', name: '乳品', emoji: '🥛', color: '#E3F2FD', subColor: '#2196F3' },
];

export const products = [
  // 水果
  {
    id: 'f1', categoryId: '1', name: '红心火龙果', spec: '3个装 约900g',
    price: 19.9, originalPrice: 29.9, unit: '盒', tag: '进口',
    emoji: '🔴', bgColor: '#FFE8E8', hot: true, isNew: false,
  },
  {
    id: 'f2', categoryId: '1', name: '湖南冰糖橙', spec: '5斤装',
    price: 24.9, originalPrice: 34.9, unit: '袋', tag: '产地直发',
    emoji: '🍊', bgColor: '#FFF3E0', hot: false, isNew: false,
  },
  {
    id: 'f3', categoryId: '1', name: '阿克苏苹果', spec: '6个装 约1.2kg',
    price: 29.9, originalPrice: 39.9, unit: '盒', tag: '新疆直邮',
    emoji: '🍎', bgColor: '#FFE8E8', hot: true, isNew: false,
  },
  {
    id: 'f4', categoryId: '1', name: '精品蓝莓', spec: '125g×2盒',
    price: 39.9, originalPrice: 59.9, unit: '组', tag: '今日上市',
    emoji: '🫐', bgColor: '#EDE7F6', hot: false, isNew: true,
  },
  {
    id: 'f5', categoryId: '1', name: '泰国小芒果', spec: '500g',
    price: 12.9, originalPrice: 19.9, unit: '袋', tag: '进口',
    emoji: '🥭', bgColor: '#FFF8E1', hot: true, isNew: false,
  },
  {
    id: 'f6', categoryId: '1', name: '云南草莓', spec: '500g/盒',
    price: 22.9, originalPrice: 32.9, unit: '盒', tag: '当日采摘',
    emoji: '🍓', bgColor: '#FCE4EC', hot: true, isNew: false,
  },
  // 蔬菜
  {
    id: 'v1', categoryId: '2', name: '有机菠菜', spec: '300g/袋',
    price: 5.9, originalPrice: 8.9, unit: '袋', tag: '有机认证',
    emoji: '🥬', bgColor: '#E8F5E9', hot: false, isNew: false,
  },
  {
    id: 'v2', categoryId: '2', name: '白玉菇', spec: '250g/盒',
    price: 4.9, originalPrice: 6.9, unit: '盒', tag: '新鲜',
    emoji: '🍄', bgColor: '#F5F5F5', hot: false, isNew: false,
  },
  {
    id: 'v3', categoryId: '2', name: '水培生菜', spec: '200g/袋',
    price: 3.9, originalPrice: 5.9, unit: '袋', tag: '无土水培',
    emoji: '🥗', bgColor: '#E8F5E9', hot: true, isNew: false,
  },
  {
    id: 'v4', categoryId: '2', name: '西红柿', spec: '500g/袋',
    price: 4.5, originalPrice: 6.5, unit: '袋', tag: '有机',
    emoji: '🍅', bgColor: '#FFE8E8', hot: true, isNew: false,
  },
  {
    id: 'v5', categoryId: '2', name: '土豆', spec: '1kg/袋',
    price: 3.9, originalPrice: 5.9, unit: '袋', tag: '产地直发',
    emoji: '🥔', bgColor: '#FFF8E1', hot: false, isNew: false,
  },
  {
    id: 'v6', categoryId: '2', name: '娃娃菜', spec: '2棵/包',
    price: 3.5, originalPrice: 5.5, unit: '包', tag: '新鲜',
    emoji: '🥦', bgColor: '#E8F5E9', hot: false, isNew: true,
  },
  // 肉类
  {
    id: 'm1', categoryId: '3', name: '黑猪五花肉', spec: '300g/盒',
    price: 29.9, originalPrice: 39.9, unit: '盒', tag: '冰鲜',
    emoji: '🥩', bgColor: '#FFF0EE', hot: true, isNew: false,
  },
  {
    id: 'm2', categoryId: '3', name: '鸡胸肉', spec: '500g/袋',
    price: 15.9, originalPrice: 22.9, unit: '袋', tag: '冰鲜',
    emoji: '🍗', bgColor: '#FFF3E0', hot: false, isNew: false,
  },
  {
    id: 'm3', categoryId: '3', name: '羊肉卷', spec: '500g/盒',
    price: 39.9, originalPrice: 54.9, unit: '盒', tag: '冷冻',
    emoji: '🐑', bgColor: '#F3E5F5', hot: false, isNew: false,
  },
  {
    id: 'm4', categoryId: '3', name: '猪排骨', spec: '500g/盒',
    price: 34.9, originalPrice: 44.9, unit: '盒', tag: '冰鲜',
    emoji: '🦴', bgColor: '#FFF0EE', hot: true, isNew: false,
  },
  // 蛋品
  {
    id: 'e1', categoryId: '4', name: '散养土鸡蛋', spec: '30枚/盒',
    price: 28.9, originalPrice: 38.9, unit: '盒', tag: '散养',
    emoji: '🥚', bgColor: '#FFFDE7', hot: true, isNew: false,
  },
  {
    id: 'e2', categoryId: '4', name: '鹌鹑蛋', spec: '30枚/盒',
    price: 9.9, originalPrice: 14.9, unit: '盒', tag: '新鲜',
    emoji: '🥚', bgColor: '#FFF9E6', hot: false, isNew: false,
  },
  {
    id: 'e3', categoryId: '4', name: '咸鸭蛋', spec: '10枚/盒',
    price: 12.9, originalPrice: 18.9, unit: '盒', tag: '腌制',
    emoji: '🥚', bgColor: '#FFFDE7', hot: false, isNew: false,
  },
  // 乳品
  {
    id: 'd1', categoryId: '5', name: '伊利纯牛奶', spec: '250ml×12盒',
    price: 39.9, originalPrice: 59.9, unit: '箱', tag: '低温',
    emoji: '🥛', bgColor: '#E3F2FD', hot: true, isNew: false,
  },
  {
    id: 'd2', categoryId: '5', name: '蒙牛酸奶', spec: '200g×4杯',
    price: 14.9, originalPrice: 22.9, unit: '组', tag: '益生菌',
    emoji: '🍦', bgColor: '#EFF8FF', hot: false, isNew: false,
  },
  {
    id: 'd3', categoryId: '5', name: '进口芝士片', spec: '10片/盒',
    price: 19.9, originalPrice: 29.9, unit: '盒', tag: '进口',
    emoji: '🧀', bgColor: '#FFF3E0', hot: false, isNew: false,
  },
  {
    id: 'd4', categoryId: '5', name: '安慕希希腊酸奶', spec: '205g×10杯',
    price: 49.9, originalPrice: 69.9, unit: '箱', tag: '0添加',
    emoji: '🥛', bgColor: '#E3F2FD', hot: true, isNew: true,
  },
];

export const recipes = [
  {
    id: 'r1',
    name: '番茄炒蛋',
    emoji: '🍳',
    bgColor: '#FFE8E8',
    time: '15分钟',
    servings: '2人份',
    difficulty: '简单',
    tags: ['家常', '快手'],
    desc: '经典家常菜，酸甜开胃，10分钟搞定',
    ingredients: [
      { productId: 'v4', name: '西红柿', amount: '2个(约400g)', emoji: '🍅' },
      { productId: 'e1', name: '散养土鸡蛋', amount: '3个', emoji: '🥚' },
    ],
    steps: [
      '西红柿洗净切块，鸡蛋打入碗中搅散备用',
      '热锅凉油（多放点油），倒入蛋液中火翻炒至嫩熟，盛出',
      '另起锅，放油爆香葱花，加入西红柿翻炒出汁',
      '加盐半茶匙、白糖少许调味，倒入鸡蛋翻炒均匀即可',
    ],
  },
  {
    id: 'r2',
    name: '清炒菠菜',
    emoji: '🥬',
    bgColor: '#E8F5E9',
    time: '10分钟',
    servings: '2人份',
    difficulty: '简单',
    tags: ['素食', '健康', '快手'],
    desc: '清淡爽口，补铁补钙，5分钟出锅',
    ingredients: [
      { productId: 'v1', name: '有机菠菜', amount: '300g', emoji: '🥬' },
    ],
    steps: [
      '菠菜洗净后焯水30秒（去除草酸），捞出备用',
      '热锅宽油，爆香蒜末',
      '下菠菜大火快炒1分钟',
      '加盐、少许生抽调味，出锅即可',
    ],
  },
  {
    id: 'r3',
    name: '土豆炖排骨',
    emoji: '🍖',
    bgColor: '#FFF0EE',
    time: '50分钟',
    servings: '4人份',
    difficulty: '中等',
    tags: ['炖菜', '家常', '补钙'],
    desc: '香浓入味，肉质软烂，下饭神器',
    ingredients: [
      { productId: 'm4', name: '猪排骨', amount: '500g', emoji: '🦴' },
      { productId: 'v5', name: '土豆', amount: '2个(约400g)', emoji: '🥔' },
    ],
    steps: [
      '排骨冷水下锅，加料酒焯水5分钟去腥，捞出冲洗',
      '土豆去皮切滚刀块备用',
      '热锅加油，爆香姜蒜，加入排骨翻炒至微焦',
      '加入土豆、生抽、老抽、料酒，加水没过食材',
      '大火烧开转小火炖40分钟，大火收汁加盐调味',
    ],
  },
  {
    id: 'r4',
    name: '宫保鸡丁',
    emoji: '🍲',
    bgColor: '#FFF8E1',
    time: '25分钟',
    servings: '3人份',
    difficulty: '中等',
    tags: ['川菜', '下饭', '微辣'],
    desc: '鲜香微辣，鸡丁嫩滑，花生酥脆',
    ingredients: [
      { productId: 'm2', name: '鸡胸肉', amount: '300g', emoji: '🍗' },
    ],
    steps: [
      '鸡胸肉切丁，加盐、生粉、生抽腌制15分钟',
      '热锅加油，下花椒、干辣椒爆香',
      '加入鸡丁翻炒至变色，盛出备用',
      '重新起锅，加入宫保汁（糖醋生抽混合），加入鸡丁、花生米翻炒出锅',
    ],
  },
  {
    id: 'r5',
    name: '牛奶燕麦粥',
    emoji: '🥣',
    bgColor: '#E3F2FD',
    time: '8分钟',
    servings: '1人份',
    difficulty: '简单',
    tags: ['早餐', '营养', '健康'],
    desc: '高蛋白早餐，醇香浓郁，做法超简单',
    ingredients: [
      { productId: 'd1', name: '伊利纯牛奶', amount: '250ml', emoji: '🥛' },
      { productId: 'e1', name: '散养土鸡蛋', amount: '1个', emoji: '🥚' },
    ],
    steps: [
      '牛奶倒入小锅，小火加热至微热',
      '加入快熟燕麦片50g，搅拌均匀',
      '煮至微沸后关火',
      '可加蜂蜜、坚果或新鲜水果装饰后食用',
    ],
  },
];
