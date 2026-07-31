export const categories = [
  { id: 'fruit',     name: '水果', icon: '🍎', color: '#FDEEEE' },
  { id: 'vegetable', name: '蔬菜', icon: '🥬', color: '#EDF8EF' },
  { id: 'meat',      name: '肉类', icon: '🥩', color: '#FFF1EA' },
  { id: 'egg',       name: '蛋品', icon: '🥚', color: '#FFF8DB' },
  { id: 'dairy',     name: '乳品', icon: '🥛', color: '#EAF6FF' },
];

export const products = [
  // ─── 水果 20种 ───────────────────────────────────────
  { id: 'apple-fuji', categoryId: 'fruit', name: '陕西红富士苹果', spec: '5斤装', price: 29.9, originalPrice: 36.9, unit: '箱', icon: '🍎', color: '#FDEEEE', tag: '平台质检', origin: '陕西洛川', variety: '红富士', farmer: '李建国果园', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'orange', categoryId: 'fruit', name: '赣南脐橙', spec: '3斤装', price: 19.8, originalPrice: 25.8, unit: '袋', icon: '🍊', color: '#FFF3DF', tag: '产地直发', origin: '江西赣州', variety: '脐橙', farmer: '青山合作社', pickedAt: '昨日采摘', report: '甜度抽检合格' },
  { id: 'blueberry', categoryId: 'fruit', name: '云南高山蓝莓', spec: '125g×2盒', price: 39.9, originalPrice: 52.0, unit: '组', icon: '🫐', color: '#EEF0FD', tag: '当季现摘', origin: '云南曲靖', variety: '蓝莓', farmer: '云岭浆果园', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'mango', categoryId: 'fruit', name: '海南贵妃芒果', spec: '4斤装', price: 34.9, originalPrice: 42.0, unit: '箱', icon: '🥭', color: '#FFF3DF', tag: '产地直发', origin: '海南三亚', variety: '贵妃芒', farmer: '南岛农场', pickedAt: '今日采摘', report: '甜度抽检合格' },
  { id: 'mandarin', categoryId: 'fruit', name: '广西砂糖橘', spec: '5斤装', price: 22.9, originalPrice: 29.0, unit: '箱', icon: '🍊', color: '#FFF3DF', tag: '平台质检', origin: '广西桂林', variety: '砂糖橘', farmer: '桂农合作社', pickedAt: '昨日采摘', report: '农残检测合格' },
  { id: 'hami-melon', categoryId: 'fruit', name: '新疆哈密瓜', spec: '约3kg/个', price: 28.9, originalPrice: 35.0, unit: '个', icon: '🍈', color: '#F5FBEA', tag: '新疆直邮', origin: '新疆哈密', variety: '哈密瓜', farmer: '西域农户', pickedAt: '今日入仓', report: '甜度抽检合格' },
  { id: 'cherry', categoryId: 'fruit', name: '四川大红车厘子', spec: '500g', price: 49.9, originalPrice: 65.0, unit: '盒', icon: '🍒', color: '#FDEEEE', tag: '顺丰空运', origin: '四川凉山', variety: '车厘子', farmer: '川红农园', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'lychee', categoryId: 'fruit', name: '广东妃子笑荔枝', spec: '2斤装', price: 38.9, originalPrice: 48.0, unit: '盒', icon: '🍓', color: '#FDEEEE', tag: '冷链空运', origin: '广东茂名', variety: '妃子笑', farmer: '粤南荔园', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'dragon-fruit', categoryId: 'fruit', name: '福建红心火龙果', spec: '3个约750g', price: 24.9, originalPrice: 32.0, unit: '盒', icon: '🔴', color: '#FDEEEE', tag: '产地直发', origin: '福建漳州', variety: '红心火龙果', farmer: '闽南种植户', pickedAt: '昨日采摘', report: '农残检测合格' },
  { id: 'grape', categoryId: 'fruit', name: '山东阳光玫瑰葡萄', spec: '500g', price: 29.9, originalPrice: 39.0, unit: '串', icon: '🍇', color: '#F5EEFF', tag: '精选串', origin: '山东济南', variety: '阳光玫瑰', farmer: '鲁农葡萄园', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'strawberry', categoryId: 'fruit', name: '云南奶油草莓', spec: '500g', price: 25.9, originalPrice: 32.0, unit: '盒', icon: '🍓', color: '#FDEEEE', tag: '当季现摘', origin: '云南昆明', variety: '奶油草莓', farmer: '滇红莓园', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'pear', categoryId: 'fruit', name: '河北雪花梨', spec: '5斤装', price: 18.9, originalPrice: 24.0, unit: '箱', icon: '🍐', color: '#F5FBEA', tag: '产地直发', origin: '河北赵县', variety: '雪花梨', farmer: '赵雪梨园', pickedAt: '昨日采摘', report: '农残检测合格' },
  { id: 'ice-orange', categoryId: 'fruit', name: '湖南麻阳冰糖橙', spec: '5斤装', price: 26.9, originalPrice: 33.0, unit: '箱', icon: '🍊', color: '#FFF3DF', tag: '地理标志', origin: '湖南怀化', variety: '冰糖橙', farmer: '麻阳橙园', pickedAt: '今日采摘', report: '甜度抽检合格' },
  { id: 'kiwi', categoryId: 'fruit', name: '四川红心猕猴桃', spec: '12个装', price: 32.9, originalPrice: 42.0, unit: '盒', icon: '🥝', color: '#EDF8EF', tag: '冷链配送', origin: '四川蒲江', variety: '红心猕猴桃', farmer: '蜀丰奇异园', pickedAt: '今日采摘', report: '糖度检测合格' },
  { id: 'banana', categoryId: 'fruit', name: '广西香蕉', spec: '约2斤/把', price: 9.9, originalPrice: 13.0, unit: '把', icon: '🍌', color: '#FFFBE6', tag: '产地直发', origin: '广西南宁', variety: '香蕉', farmer: '桂果合作社', pickedAt: '昨日入仓', report: '农残检测合格' },
  { id: 'pineapple', categoryId: 'fruit', name: '海南金钻凤梨', spec: '约1.5kg/个', price: 16.9, originalPrice: 22.0, unit: '个', icon: '🍍', color: '#FFFBE6', tag: '当季现摘', origin: '海南万宁', variety: '金钻凤梨', farmer: '琼南凤梨园', pickedAt: '今日入仓', report: '甜度抽检合格' },
  { id: 'fig', categoryId: 'fruit', name: '新疆新鲜无花果', spec: '500g', price: 28.9, originalPrice: 38.0, unit: '盒', icon: '🟣', color: '#F5EEFF', tag: '顺丰空运', origin: '新疆阿图什', variety: '无花果', farmer: '西域无花果园', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'persimmon', categoryId: 'fruit', name: '陕西脆柿子', spec: '4斤装', price: 21.9, originalPrice: 28.0, unit: '箱', icon: '🟠', color: '#FFF3DF', tag: '平台质检', origin: '陕西富平', variety: '磨盘柿', farmer: '渭南柿园', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'watermelon', categoryId: 'fruit', name: '黑美人小西瓜', spec: '约3kg/个', price: 23.9, originalPrice: 30.0, unit: '个', icon: '🍉', color: '#FDEEEE', tag: '当季现摘', origin: '海南昌江', variety: '黑美人', farmer: '琼农瓜园', pickedAt: '今日采摘', report: '甜度抽检合格' },
  { id: 'plum', categoryId: 'fruit', name: '云南黑布林李子', spec: '500g', price: 17.9, originalPrice: 24.0, unit: '盒', icon: '🟣', color: '#F5EEFF', tag: '产地直发', origin: '云南丽江', variety: '黑布林', farmer: '滇西李园', pickedAt: '昨日采摘', report: '农残检测合格' },

  // ─── 蔬菜 20种 ───────────────────────────────────────
  { id: 'spinach', categoryId: 'vegetable', name: '有机菠菜', spec: '300g', price: 6.9, originalPrice: 8.9, unit: '袋', icon: '🥬', color: '#EDF8EF', tag: '有机认证', origin: '山东寿光', variety: '绿叶菜', farmer: '丰禾农场', pickedAt: '清晨采摘', report: '农残检测合格' },
  { id: 'tomato', categoryId: 'vegetable', name: '自然熟番茄', spec: '500g', price: 5.8, originalPrice: 7.2, unit: '盒', icon: '🍅', color: '#FDEEEE', tag: '当季新鲜', origin: '云南玉溪', variety: '粉果番茄', farmer: '云禾农户', pickedAt: '今日入仓', report: '外观抽检合格' },
  { id: 'cucumber', categoryId: 'vegetable', name: '旱黄瓜', spec: '500g', price: 4.9, originalPrice: 6.5, unit: '根', icon: '🥒', color: '#EDF8EF', tag: '产地直发', origin: '山东潍坊', variety: '旱黄瓜', farmer: '鲁菜合作社', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'bittermelon', categoryId: 'vegetable', name: '海南苦瓜', spec: '500g', price: 5.5, originalPrice: 7.0, unit: '根', icon: '🥒', color: '#EDF8EF', tag: '当季新鲜', origin: '海南海口', variety: '苦瓜', farmer: '琼岛农户', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'lotus-root', categoryId: 'vegetable', name: '湖北莲藕', spec: '500g', price: 7.9, originalPrice: 9.9, unit: '节', icon: '🪷', color: '#FFF3DF', tag: '产地直发', origin: '湖北洪湖', variety: '九孔莲藕', farmer: '洪湖藕农', pickedAt: '今日采挖', report: '外观抽检合格' },
  { id: 'carrot', categoryId: 'vegetable', name: '甘肃胡萝卜', spec: '1kg', price: 5.9, originalPrice: 7.5, unit: '袋', icon: '🥕', color: '#FFF3DF', tag: '产地直发', origin: '甘肃张掖', variety: '胡萝卜', farmer: '陇原菜农', pickedAt: '今日采收', report: '农残检测合格' },
  { id: 'broccoli', categoryId: 'vegetable', name: '山东西兰花', spec: '300g/颗', price: 6.9, originalPrice: 8.5, unit: '颗', icon: '🥦', color: '#EDF8EF', tag: '平台质检', origin: '山东济宁', variety: '西兰花', farmer: '鲁园菜农', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'mushroom', categoryId: 'vegetable', name: '云南松茸', spec: '200g', price: 58.0, originalPrice: 75.0, unit: '盒', icon: '🍄', color: '#FFF8DB', tag: '野生采摘', origin: '云南迪庆', variety: '松茸', farmer: '迪庆采集队', pickedAt: '今日入仓', report: '外观抽检合格' },
  { id: 'cabbage', categoryId: 'vegetable', name: '东北大白菜', spec: '约1.5kg/棵', price: 4.9, originalPrice: 6.5, unit: '棵', icon: '🥬', color: '#EDF8EF', tag: '产地直发', origin: '黑龙江哈尔滨', variety: '大白菜', farmer: '北大荒合作社', pickedAt: '昨日采摘', report: '农残检测合格' },
  { id: 'garlic', categoryId: 'vegetable', name: '山东金乡大蒜', spec: '500g', price: 6.8, originalPrice: 8.9, unit: '袋', icon: '🧄', color: '#FFF8DB', tag: '地理标志', origin: '山东金乡', variety: '紫皮蒜', farmer: '金乡蒜农', pickedAt: '本月收获', report: '外观抽检合格' },
  { id: 'potato', categoryId: 'vegetable', name: '甘肃定西马铃薯', spec: '2.5斤', price: 5.9, originalPrice: 7.9, unit: '袋', icon: '🥔', color: '#FFF8DB', tag: '产地直发', origin: '甘肃定西', variety: '马铃薯', farmer: '陇中薯农', pickedAt: '本月收获', report: '农残检测合格' },
  { id: 'green-pepper', categoryId: 'vegetable', name: '湖南螺丝椒', spec: '300g', price: 5.5, originalPrice: 7.0, unit: '袋', icon: '🫑', color: '#EDF8EF', tag: '当季新鲜', origin: '湖南常德', variety: '螺丝椒', farmer: '湘辣农园', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'eggplant', categoryId: 'vegetable', name: '长茄子', spec: '500g', price: 4.9, originalPrice: 6.5, unit: '根', icon: '🍆', color: '#F5EEFF', tag: '产地直发', origin: '广东惠州', variety: '长茄', farmer: '粤东农户', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'celery', categoryId: 'vegetable', name: '西芹', spec: '300g', price: 4.5, originalPrice: 5.9, unit: '根', icon: '🌿', color: '#EDF8EF', tag: '平台质检', origin: '山东临沂', variety: '西芹', farmer: '鲁南菜农', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'okra', categoryId: 'vegetable', name: '海南秋葵', spec: '250g', price: 8.9, originalPrice: 11.0, unit: '盒', icon: '🌿', color: '#EDF8EF', tag: '当季新鲜', origin: '海南文昌', variety: '秋葵', farmer: '琼农合作社', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'pea-sprout', categoryId: 'vegetable', name: '云南豌豆尖', spec: '200g', price: 9.9, originalPrice: 12.5, unit: '袋', icon: '🥬', color: '#EDF8EF', tag: '产地直发', origin: '云南昆明', variety: '豌豆尖', farmer: '滇农合作社', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'yam', categoryId: 'vegetable', name: '河南铁棍山药', spec: '500g', price: 12.9, originalPrice: 16.0, unit: '根', icon: '🟤', color: '#FFF3DF', tag: '地理标志', origin: '河南焦作', variety: '铁棍山药', farmer: '温县山药户', pickedAt: '本月收获', report: '外观抽检合格' },
  { id: 'corn', categoryId: 'vegetable', name: '黑龙江甜糯玉米', spec: '4根装', price: 14.9, originalPrice: 18.0, unit: '组', icon: '🌽', color: '#FFFBE6', tag: '产地直发', origin: '黑龙江齐齐哈尔', variety: '甜糯玉米', farmer: '北大荒玉米户', pickedAt: '今日采摘', report: '农残检测合格' },
  { id: 'pumpkin', categoryId: 'vegetable', name: '贝贝南瓜', spec: '约400g/个', price: 6.9, originalPrice: 8.9, unit: '个', icon: '🎃', color: '#FFF3DF', tag: '产地直发', origin: '浙江台州', variety: '贝贝南瓜', farmer: '浙南农户', pickedAt: '今日入仓', report: '外观抽检合格' },
  { id: 'purple-sweet-potato', categoryId: 'vegetable', name: '云南紫薯', spec: '500g', price: 8.9, originalPrice: 11.0, unit: '袋', icon: '🟣', color: '#F5EEFF', tag: '产地直发', origin: '云南楚雄', variety: '紫薯', farmer: '滇中薯农', pickedAt: '本月收获', report: '农残检测合格' },

  // ─── 肉类 20种 ───────────────────────────────────────
  { id: 'beef', categoryId: 'meat', name: '冷鲜牛肉块', spec: '500g', price: 45.9, originalPrice: 52.9, unit: '盒', icon: '🥩', color: '#FFF1EA', tag: '冷链配送', origin: '内蒙古通辽', variety: '黄牛肉', farmer: '牧原合作社', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'pork-belly', categoryId: 'meat', name: '黑猪五花肉', spec: '300g', price: 36.9, originalPrice: 45.0, unit: '盒', icon: '🥩', color: '#FFF1EA', tag: '黑猪认证', origin: '湖南宁乡', variety: '宁乡花猪', farmer: '湘黑猪场', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'chicken-breast', categoryId: 'meat', name: '散养鸡胸肉', spec: '500g×2', price: 29.9, originalPrice: 38.0, unit: '组', icon: '🍗', color: '#FFF3DF', tag: '散养认证', origin: '安徽阜阳', variety: '三黄鸡', farmer: '皖北养殖场', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'lamb-chop', categoryId: 'meat', name: '内蒙古羊排', spec: '500g', price: 68.9, originalPrice: 85.0, unit: '盒', icon: '🍖', color: '#FFF1EA', tag: '草原直供', origin: '内蒙古锡林郭勒', variety: '苏尼特羊', farmer: '锡盟牧场', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'duck-breast', categoryId: 'meat', name: '樱桃谷鸭胸肉', spec: '400g', price: 26.9, originalPrice: 33.0, unit: '盒', icon: '🍗', color: '#FFF3DF', tag: '冷链配送', origin: '北京顺义', variety: '樱桃谷鸭', farmer: '顺义养鸭场', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'pork-tenderloin', categoryId: 'meat', name: '猪里脊肉', spec: '300g', price: 22.9, originalPrice: 28.0, unit: '盒', icon: '🥩', color: '#FFF1EA', tag: '平台质检', origin: '河南南阳', variety: '外三元', farmer: '中原肉联厂', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'beef-brisket', categoryId: 'meat', name: '澳洲牛腩', spec: '500g', price: 79.9, originalPrice: 98.0, unit: '盒', icon: '🥩', color: '#FFF1EA', tag: '进口冷冻', origin: '澳大利亚', variety: '安格斯牛', farmer: '进口直采', pickedAt: '今日解冻', report: '进口检疫合格' },
  { id: 'lamb-roll', categoryId: 'meat', name: '宁夏羊肉卷', spec: '500g', price: 49.9, originalPrice: 62.0, unit: '盒', icon: '🍖', color: '#FFF1EA', tag: '冷冻配送', origin: '宁夏盐池', variety: '滩羊', farmer: '宁夏牧场', pickedAt: '今日切片', report: '检疫合格' },
  { id: 'chicken-thigh', categoryId: 'meat', name: '走地鸡腿', spec: '2只约500g', price: 28.9, originalPrice: 35.0, unit: '盒', icon: '🍗', color: '#FFF3DF', tag: '散养认证', origin: '江西吉安', variety: '泰和乌鸡', farmer: '赣中养殖场', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'pork-ribs', categoryId: 'meat', name: '猪排骨', spec: '500g', price: 34.9, originalPrice: 42.0, unit: '盒', icon: '🍖', color: '#FFF1EA', tag: '平台质检', origin: '湖南株洲', variety: '外三元', farmer: '湘中肉联厂', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'beef-tendon', categoryId: 'meat', name: '牛腱子', spec: '400g', price: 52.9, originalPrice: 65.0, unit: '盒', icon: '🥩', color: '#FFF1EA', tag: '冷链配送', origin: '内蒙古赤峰', variety: '黄牛', farmer: '赤峰牧场', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'pork-neck', categoryId: 'meat', name: '猪梅花肉', spec: '300g', price: 28.9, originalPrice: 35.0, unit: '盒', icon: '🥩', color: '#FFF1EA', tag: '平台质检', origin: '广东惠州', variety: '本地猪', farmer: '粤农养殖场', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'lamb-leg', categoryId: 'meat', name: '新疆羊腿肉', spec: '500g', price: 58.9, originalPrice: 72.0, unit: '盒', icon: '🍖', color: '#FFF1EA', tag: '新疆直邮', origin: '新疆喀什', variety: '湖羊', farmer: '南疆牧民', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'duck-leg', categoryId: 'meat', name: '麻鸭腿', spec: '2只装', price: 22.9, originalPrice: 28.0, unit: '盒', icon: '🍗', color: '#FFF3DF', tag: '产地直发', origin: '湖南衡阳', variety: '麻鸭', farmer: '湘南养殖场', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'pig-trotter', categoryId: 'meat', name: '猪蹄', spec: '约600g/只', price: 19.9, originalPrice: 25.0, unit: '只', icon: '🦶', color: '#FFF1EA', tag: '平台质检', origin: '四川乐山', variety: '本地猪', farmer: '川中肉联厂', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'beef-tongue', categoryId: 'meat', name: '澳洲牛舌', spec: '400g', price: 65.9, originalPrice: 80.0, unit: '盒', icon: '🥩', color: '#FFF1EA', tag: '进口冷冻', origin: '澳大利亚', variety: '安格斯牛', farmer: '进口直采', pickedAt: '今日解冻', report: '进口检疫合格' },
  { id: 'chicken-wing', categoryId: 'meat', name: '鸡全翅', spec: '500g', price: 24.9, originalPrice: 30.0, unit: '盒', icon: '🍗', color: '#FFF3DF', tag: '冷链配送', origin: '山东烟台', variety: '白羽鸡', farmer: '鲁农养殖场', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'beef-rib', categoryId: 'meat', name: '牛肋条肉', spec: '500g', price: 68.9, originalPrice: 85.0, unit: '盒', icon: '🥩', color: '#FFF1EA', tag: '草原直供', origin: '内蒙古呼伦贝尔', variety: '西门塔尔牛', farmer: '呼伦贝尔牧场', pickedAt: '今日分割', report: '检疫合格' },
  { id: 'pork-minced', categoryId: 'meat', name: '猪肉馅', spec: '300g', price: 16.9, originalPrice: 21.0, unit: '盒', icon: '🥩', color: '#FFF1EA', tag: '新鲜绞制', origin: '河南驻马店', variety: '外三元', farmer: '中原肉联厂', pickedAt: '今日绞制', report: '检疫合格' },
  { id: 'lamb-loin', categoryId: 'meat', name: '羊里脊肉', spec: '300g', price: 55.9, originalPrice: 68.0, unit: '盒', icon: '🍖', color: '#FFF1EA', tag: '草原直供', origin: '内蒙古鄂尔多斯', variety: '乌珠穆沁羊', farmer: '鄂尔多斯牧场', pickedAt: '今日分割', report: '检疫合格' },

  // ─── 蛋品 20种 ───────────────────────────────────────
  { id: 'eggs', categoryId: 'egg', name: '散养土鸡蛋', spec: '20枚', price: 22.8, originalPrice: 28.8, unit: '盒', icon: '🥚', color: '#FFF8DB', tag: '批次溯源', origin: '安徽滁州', variety: '散养鸡蛋', farmer: '小岗养殖场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'duck-egg', categoryId: 'egg', name: '高邮鸭蛋', spec: '10枚', price: 15.9, originalPrice: 19.9, unit: '盒', icon: '🥚', color: '#EAF6FF', tag: '地理标志', origin: '江苏高邮', variety: '高邮鸭蛋', farmer: '高邮鸭场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'goose-egg', categoryId: 'egg', name: '鹅蛋', spec: '6枚', price: 28.9, originalPrice: 35.0, unit: '盒', icon: '🥚', color: '#FFF8DB', tag: '产地直发', origin: '浙江湖州', variety: '皖西白鹅蛋', farmer: '湖州鹅场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'quail-egg', categoryId: 'egg', name: '鹌鹑蛋', spec: '30枚', price: 9.9, originalPrice: 13.0, unit: '盒', icon: '🥚', color: '#FFF3DF', tag: '批次溯源', origin: '湖北孝感', variety: '鹌鹑蛋', farmer: '孝感鹌鹑场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'black-chicken-egg', categoryId: 'egg', name: '泰和乌鸡蛋', spec: '20枚', price: 32.9, originalPrice: 40.0, unit: '盒', icon: '🥚', color: '#FFF8DB', tag: '地理标志', origin: '江西泰和', variety: '乌鸡蛋', farmer: '泰和乌鸡场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'salted-duck-egg', categoryId: 'egg', name: '高邮咸鸭蛋', spec: '6枚', price: 18.9, originalPrice: 23.0, unit: '盒', icon: '🥚', color: '#EAF6FF', tag: '传统腌制', origin: '江苏高邮', variety: '咸鸭蛋', farmer: '高邮鸭场', pickedAt: '腌制45天', report: '食品安全合格' },
  { id: 'century-egg', categoryId: 'egg', name: '松花皮蛋', spec: '4枚', price: 12.9, originalPrice: 16.0, unit: '盒', icon: '🥚', color: '#EDF8EF', tag: '传统工艺', origin: '湖南益阳', variety: '松花皮蛋', farmer: '湘益蛋品厂', pickedAt: '工艺制作', report: '食品安全合格' },
  { id: 'organic-egg', categoryId: 'egg', name: '有机认证鸡蛋', spec: '30枚', price: 45.9, originalPrice: 58.0, unit: '盒', icon: '🥚', color: '#EDF8EF', tag: '有机认证', origin: '黑龙江绥化', variety: '有机鸡蛋', farmer: '北大荒有机农场', pickedAt: '今日分拣', report: '有机认证合格' },
  { id: 'green-shell-egg', categoryId: 'egg', name: '绿壳鸡蛋', spec: '20枚', price: 38.9, originalPrice: 48.0, unit: '盒', icon: '🥚', color: '#EDF8EF', tag: '批次溯源', origin: '湖北咸宁', variety: '绿壳蛋', farmer: '咸宁养殖场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'sea-duck-egg', categoryId: 'egg', name: '北部湾海鸭蛋', spec: '6枚', price: 32.9, originalPrice: 40.0, unit: '盒', icon: '🥚', color: '#EAF6FF', tag: '地理标志', origin: '广西北海', variety: '海鸭蛋', farmer: '北海海鸭场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'first-egg', categoryId: 'egg', name: '土鸡初产小蛋', spec: '20枚', price: 28.9, originalPrice: 36.0, unit: '盒', icon: '🥚', color: '#FFF8DB', tag: '初产珍贵', origin: '四川南充', variety: '初产蛋', farmer: '川中土鸡场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'mountain-chicken-egg', categoryId: 'egg', name: '黔北山地散养蛋', spec: '25枚', price: 35.9, originalPrice: 44.0, unit: '盒', icon: '🥚', color: '#FFF8DB', tag: '山地散养', origin: '贵州遵义', variety: '土鸡蛋', farmer: '黔北山地农场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'spiced-egg', categoryId: 'egg', name: '五香卤蛋', spec: '8枚', price: 16.9, originalPrice: 21.0, unit: '盒', icon: '🥚', color: '#FFF3DF', tag: '现卤现发', origin: '上海松江', variety: '卤鸡蛋', farmer: '沪郊食品厂', pickedAt: '今日卤制', report: '食品安全合格' },
  { id: 'tea-egg', categoryId: 'egg', name: '台湾风味茶叶蛋', spec: '8枚', price: 18.9, originalPrice: 23.0, unit: '盒', icon: '🥚', color: '#FFF3DF', tag: '传统配方', origin: '闽台风味', variety: '茶叶蛋', farmer: '闽台食品厂', pickedAt: '今日制作', report: '食品安全合格' },
  { id: 'rich-yolk-egg', categoryId: 'egg', name: '虫草喂养营养蛋', spec: '20枚', price: 52.9, originalPrice: 65.0, unit: '盒', icon: '🥚', color: '#FFF8DB', tag: '高端营养', origin: '云南大理', variety: '虫草蛋', farmer: '大理高端养殖场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'double-yolk-egg', categoryId: 'egg', name: '扬州双黄鸭蛋', spec: '6枚', price: 25.9, originalPrice: 32.0, unit: '盒', icon: '🥚', color: '#EAF6FF', tag: '批次溯源', origin: '江苏扬州', variety: '双黄鸭蛋', farmer: '扬州鸭场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'bamboo-chicken-egg', categoryId: 'egg', name: '安吉竹林走地蛋', spec: '20枚', price: 36.9, originalPrice: 45.0, unit: '盒', icon: '🥚', color: '#EDF8EF', tag: '竹林散养', origin: '浙江安吉', variety: '竹林土鸡蛋', farmer: '安吉竹林农场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'pink-shell-egg', categoryId: 'egg', name: '泰山粉壳鸡蛋', spec: '20枚', price: 28.9, originalPrice: 36.0, unit: '盒', icon: '🥚', color: '#FDEEEE', tag: '批次溯源', origin: '山东泰安', variety: '粉壳蛋', farmer: '泰山蛋鸡场', pickedAt: '今日分拣', report: '兽残检测合格' },
  { id: 'omega3-egg', categoryId: 'egg', name: 'Omega-3营养强化蛋', spec: '20枚', price: 42.9, originalPrice: 52.0, unit: '盒', icon: '🥚', color: '#EDF8EF', tag: '功能营养', origin: '山东济南', variety: '功能鸡蛋', farmer: '鲁中营养蛋场', pickedAt: '今日分拣', report: '营养检测合格' },
  { id: 'low-cholesterol-egg', categoryId: 'egg', name: '低胆固醇功能蛋', spec: '20枚', price: 29.9, originalPrice: 37.0, unit: '盒', icon: '🥚', color: '#EDF8EF', tag: '营养强化', origin: '北京延庆', variety: '功能鸡蛋', farmer: '京郊营养蛋场', pickedAt: '今日分拣', report: '营养检测合格' },

  // ─── 乳品 20种 ───────────────────────────────────────
  { id: 'milk', categoryId: 'dairy', name: '低温鲜牛奶', spec: '950ml', price: 13.9, originalPrice: 16.9, unit: '瓶', icon: '🥛', color: '#EAF6FF', tag: '低温保鲜', origin: '河北张家口', variety: '巴氏鲜奶', farmer: '清牧乳业', pickedAt: '今日灌装', report: '菌落检测合格' },
  { id: 'yogurt', categoryId: 'dairy', name: '全脂鲜奶酸奶', spec: '200g×4杯', price: 18.9, originalPrice: 24.0, unit: '组', icon: '🍦', color: '#EAF6FF', tag: '低温活菌', origin: '内蒙古呼和浩特', variety: '全脂酸奶', farmer: '蒙古牧场', pickedAt: '今日发酵', report: '菌落检测合格' },
  { id: 'mozzarella', categoryId: 'dairy', name: '马苏里拉芝士', spec: '200g', price: 28.9, originalPrice: 36.0, unit: '块', icon: '🧀', color: '#FFFBE6', tag: '进口原料', origin: '意大利风味', variety: '马苏里拉', farmer: '进口奶源', pickedAt: '今日生产', report: '食品安全合格' },
  { id: 'cream', categoryId: 'dairy', name: '动物淡奶油', spec: '250ml', price: 19.9, originalPrice: 25.0, unit: '盒', icon: '🥛', color: '#EAF6FF', tag: '冷链配送', origin: '新西兰进口', variety: '动物奶油', farmer: '进口直采', pickedAt: '今日入仓', report: '食品安全合格' },
  { id: 'butter', categoryId: 'dairy', name: '法国无盐黄油', spec: '100g', price: 16.9, originalPrice: 22.0, unit: '块', icon: '🧈', color: '#FFFBE6', tag: '进口原料', origin: '法国诺曼底', variety: '淡味黄油', farmer: '进口直采', pickedAt: '今日入仓', report: '食品安全合格' },
  { id: 'goat-milk', categoryId: 'dairy', name: '秦岭新鲜羊奶', spec: '500ml', price: 22.9, originalPrice: 29.0, unit: '瓶', icon: '🥛', color: '#EDF8EF', tag: '低温保鲜', origin: '陕西富平', variety: '纯羊奶', farmer: '秦岭牧羊场', pickedAt: '今日灌装', report: '菌落检测合格' },
  { id: 'condensed-milk', categoryId: 'dairy', name: '原味炼乳', spec: '300g', price: 12.9, originalPrice: 16.0, unit: '管', icon: '🥛', color: '#EAF6FF', tag: '传统工艺', origin: '黑龙江大庆', variety: '全脂炼乳', farmer: '大庆乳业', pickedAt: '本月生产', report: '食品安全合格' },
  { id: 'greek-yogurt', categoryId: 'dairy', name: '新疆希腊酸奶', spec: '150g×4杯', price: 24.9, originalPrice: 32.0, unit: '组', icon: '🍦', color: '#EAF6FF', tag: '高蛋白', origin: '新疆乌鲁木齐', variety: '浓缩酸奶', farmer: '新疆乳业', pickedAt: '今日生产', report: '菌落检测合格' },
  { id: 'cheese-slice', categoryId: 'dairy', name: '芝士片', spec: '10片装', price: 19.9, originalPrice: 25.0, unit: '盒', icon: '🧀', color: '#FFFBE6', tag: '进口原料', origin: '丹麦风味', variety: '切达芝士', farmer: '进口奶源', pickedAt: '本月生产', report: '食品安全合格' },
  { id: 'high-calcium-milk', categoryId: 'dairy', name: '高钙低脂牛奶', spec: '250ml×12盒', price: 39.9, originalPrice: 49.0, unit: '箱', icon: '🥛', color: '#EAF6FF', tag: '低温保鲜', origin: '黑龙江哈尔滨', variety: '低脂牛奶', farmer: '龙江乳业', pickedAt: '今日灌装', report: '菌落检测合格' },
  { id: 'camel-milk', categoryId: 'dairy', name: '新疆骆驼奶', spec: '200ml×6瓶', price: 98.0, originalPrice: 128.0, unit: '组', icon: '🥛', color: '#FFF3DF', tag: '珍稀乳品', origin: '新疆阿勒泰', variety: '骆驼奶', farmer: '阿勒泰牧场', pickedAt: '今日灌装', report: '菌落检测合格' },
  { id: 'oat-milk', categoryId: 'dairy', name: '有机燕麦奶', spec: '250ml×6盒', price: 32.9, originalPrice: 42.0, unit: '组', icon: '🥛', color: '#F5FBEA', tag: '植物基', origin: '国内工厂', variety: '燕麦饮料', farmer: '工厂直供', pickedAt: '本月生产', report: '食品安全合格' },
  { id: 'coconut-milk', categoryId: 'dairy', name: '泰国椰奶', spec: '250ml×6盒', price: 28.9, originalPrice: 36.0, unit: '组', icon: '🥛', color: '#F5FBEA', tag: '进口原料', origin: '泰国', variety: '椰子奶', farmer: '进口直采', pickedAt: '今日入仓', report: '食品安全合格' },
  { id: 'buffalo-milk', categoryId: 'dairy', name: '广西水牛奶', spec: '200ml×6瓶', price: 45.9, originalPrice: 58.0, unit: '组', icon: '🥛', color: '#EAF6FF', tag: '珍稀乳品', origin: '广西南宁', variety: '水牛奶', farmer: '南宁水牛场', pickedAt: '今日灌装', report: '菌落检测合格' },
  { id: 'cream-cheese', categoryId: 'dairy', name: '奶油奶酪', spec: '250g', price: 35.9, originalPrice: 45.0, unit: '块', icon: '🧀', color: '#FFFBE6', tag: '进口原料', origin: '美国风味', variety: '奶油芝士', farmer: '进口奶源', pickedAt: '本月生产', report: '食品安全合格' },
  { id: 'soy-milk', categoryId: 'dairy', name: '东北有机豆浆', spec: '250ml×10盒', price: 24.9, originalPrice: 32.0, unit: '箱', icon: '🥛', color: '#FFF8DB', tag: '有机认证', origin: '黑龙江大豆', variety: '有机豆浆', farmer: '北大荒有机场', pickedAt: '今日生产', report: '食品安全合格' },
  { id: 'probiotic-drink', categoryId: 'dairy', name: '百亿益生菌饮料', spec: '100ml×20瓶', price: 35.9, originalPrice: 45.0, unit: '箱', icon: '🍶', color: '#EAF6FF', tag: '百亿益生菌', origin: '上海', variety: '益生菌乳饮料', farmer: '工厂直供', pickedAt: '今日生产', report: '菌落检测合格' },
  { id: 'juan-shan-milk', categoryId: 'dairy', name: '大理娟珊牛鲜奶', spec: '500ml', price: 25.9, originalPrice: 32.0, unit: '瓶', icon: '🥛', color: '#EAF6FF', tag: '娟珊牛种', origin: '云南大理', variety: '娟珊鲜奶', farmer: '大理娟珊牧场', pickedAt: '今日灌装', report: '菌落检测合格' },
  { id: 'low-lactose-milk', categoryId: 'dairy', name: '舒化低乳糖牛奶', spec: '250ml×12盒', price: 36.9, originalPrice: 46.0, unit: '箱', icon: '🥛', color: '#EAF6FF', tag: '低乳糖', origin: '内蒙古呼和浩特', variety: '低乳糖牛奶', farmer: '蒙古牧场', pickedAt: '今日灌装', report: '菌落检测合格' },
  { id: 'whey-protein', categoryId: 'dairy', name: '高蛋白乳清饮品', spec: '250ml×6瓶', price: 42.9, originalPrice: 55.0, unit: '组', icon: '🥛', color: '#EAF6FF', tag: '运动健身', origin: '上海', variety: '乳清饮品', farmer: '工厂直供', pickedAt: '今日生产', report: '食品安全合格' },
];

export const promises = ['产地清楚', '检测可查', '包赔'];

export const recipes = [
  {
    id: 'tomato-egg',
    name: '番茄炒蛋',
    desc: '酸甜下饭，适合最快展示“按菜买食材”的特色。',
    icon: '🍅',
    time: '15分钟',
    servings: '2人份',
    productIds: ['tomato', 'eggs'],
    steps: [
      '番茄切块，鸡蛋打散备用。',
      '热锅少油炒蛋，凝固后盛出。',
      '番茄炒出汁，倒回鸡蛋翻匀调味。',
    ],
  },
  {
    id: 'spinach-beef',
    name: '菠菜牛肉汤',
    desc: '清爽高蛋白，突出肉菜组合和冷链质检信息。',
    icon: '🥬',
    time: '20分钟',
    servings: '2人份',
    productIds: ['spinach', 'beef'],
    steps: [
      '菠菜洗净焯水，牛肉切薄片。',
      '清水烧开后下牛肉片，撇去浮沫。',
      '放入菠菜，少量盐调味即可。',
    ],
  },
  {
    id: 'apple-oat-milk',
    name: '苹果燕麦奶',
    desc: '早餐轻食，水果和乳品组合更适合平台推荐。',
    icon: '🍎',
    time: '8分钟',
    servings: '1人份',
    productIds: ['apple-fuji', 'oat-milk'],
    steps: [
      '苹果洗净切小块，保留部分果皮增加香气。',
      '倒入燕麦奶，与苹果一起搅打。',
      '冷藏后饮用，口感更清爽。',
    ],
  },
];

export const aiSearchScenarios = [
  {
    id: 'hotpot',
    query: '适合火锅',
    intent: '多人聚餐 / 火锅场景',
    budget: '约 ¥128',
    products: ['beef', 'lamb-roll', 'spinach', 'mushroom', 'tofu'],
    reason: '优先选择冷链肉类、菌菇和叶菜，搭配完整，供应商库存充足。',
    recipes: ['牛肉菌菇锅', '羊肉菠菜锅'],
  },
  {
    id: 'fitness',
    query: '高蛋白健身餐',
    intent: '健身 / 高蛋白 / 低脂',
    budget: '约 ¥86',
    products: ['beef', 'eggs', 'spinach', 'oat-milk'],
    reason: '动物蛋白和植物基饮品组合，控制脂肪，适合训练后补充。',
    recipes: ['菠菜牛肉汤', '鸡蛋燕麦奶早餐'],
  },
  {
    id: 'family',
    query: '100元三人晚餐',
    intent: '家庭晚餐 / 预算控制',
    budget: '约 ¥96',
    products: ['tomato', 'eggs', 'pork-ribs', 'potato', 'spinach'],
    reason: '按三菜一汤组合推荐，覆盖蛋白质、蔬菜和主食感食材。',
    recipes: ['番茄炒蛋', '土豆排骨', '清炒菠菜'],
  },
];

export const nutritionProfiles = [
  { id: 'fat-loss', title: '减脂', desc: '低脂高纤维，优先叶菜、鸡蛋、牛肉', products: ['spinach', 'eggs', 'beef'] },
  { id: 'elderly', title: '老人', desc: '少油少盐、易消化，补充优质蛋白', products: ['tofu', 'eggs', 'spinach'] },
  { id: 'child', title: '儿童', desc: '食材安全优先，颜色丰富，口味温和', products: ['apple-fuji', 'eggs', 'milk'] },
  { id: 'pregnancy', title: '孕妇', desc: '均衡搭配，避免刺激性食材，强调检测报告', products: ['eggs', 'milk', 'spinach'] },
];

export const supplierMetrics = [
  { label: '待发货订单', value: '28', note: '今日需处理' },
  { label: '库存预警', value: '6', note: 'AI 已标记' },
  { label: '待审核商品', value: '13', note: '提交平台审核' },
  { label: '7日预测销量', value: '1240', note: 'AI 预测' },
];

export const auditRisks = [
  { target: '新供应商：绿源农场', type: '供应商资质', score: 63, issue: '食品许可证图片清晰度不足，建议补充原件。' },
  { target: '山东精品草莓', type: '商品价格', score: 78, issue: '价格低于同类均值 42%，需人工复核供应能力。' },
  { target: '进口牛油果', type: '商品图片', score: 86, issue: '商品图疑似重复使用，建议核验图片来源。' },
];

export const adminStats = [
  { label: 'GMV', value: '¥28.6万', note: '较昨日 +12%' },
  { label: '订单数', value: '4218', note: '履约中 326 单' },
  { label: '供应商', value: '326', note: '待审核 18 家' },
  { label: 'AI节省审核', value: '68%', note: '按平均处理时长估算' },
];

export const aiOperationReports = [
  '明日叶菜类需求预计上涨 18%，建议给山东寿光供应商增加曝光。',
  '鸡蛋复购周期集中在 9-12 天，建议首页补货提醒覆盖 146 名用户。',
  '牛肉类库存低于安全线，建议暂停部分高折扣活动。',
];
