export interface HistoricalFigure {
  id: string;
  name: string;
  dynasty: string;
  identity: string;
  gender: "男" | "女";
  achievements: string[];
  relatedKeywords: string[];
}

export const historicalFigures: HistoricalFigure[] = [
  {
    id: "1",
    name: "秦始皇",
    dynasty: "秦朝",
    identity: "皇帝",
    gender: "男",
    achievements: ["统一六国", "建立郡县制", "修长城", "焚书坑儒"],
    relatedKeywords: ["皇帝", "统一", "秦朝", "长城", "焚书", "兵马俑", "千古一帝", "中央集权"]
  },
  {
    id: "2",
    name: "刘邦",
    dynasty: "汉朝",
    identity: "皇帝",
    gender: "男",
    achievements: ["建立汉朝", "斩白蛇起义", "文景之治"],
    relatedKeywords: ["皇帝", "汉朝", "起义", "斩白蛇", "汉高祖", "沛县"]
  },
  {
    id: "3",
    name: "项羽",
    dynasty: "秦朝",
    identity: "将军",
    gender: "男",
    achievements: ["巨鹿之战", "破釜沉舟", "霸王别姬"],
    relatedKeywords: ["将军", "秦朝", "项羽", "西楚霸王", "巨鹿", "破釜沉舟", "虞姬"]
  },
  {
    id: "4",
    name: "韩信",
    dynasty: "汉朝",
    identity: "将军",
    gender: "男",
    achievements: ["暗度陈仓", "背水一战", "十面埋伏"],
    relatedKeywords: ["将军", "汉朝", "韩信", "兵仙", "暗度陈仓", "背水一战", "多多益善"]
  },
  {
    id: "5",
    name: "诸葛亮",
    dynasty: "三国",
    identity: "丞相",
    gender: "男",
    achievements: ["三分天下", "北伐中原", "出师表", "草船借箭"],
    relatedKeywords: ["丞相", "三国", "诸葛亮", "卧龙", "蜀国", "北伐", "智慧", "木牛流马"]
  },
  {
    id: "6",
    name: "关羽",
    dynasty: "三国",
    identity: "将军",
    gender: "男",
    achievements: ["温酒斩华雄", "过五关斩六将", "单刀赴会", "刮骨疗毒"],
    relatedKeywords: ["将军", "三国", "关羽", "关公", "红脸", "忠义", "蜀国", "武圣"]
  },
  {
    id: "7",
    name: "曹操",
    dynasty: "三国",
    identity: "丞相",
    gender: "男",
    achievements: ["官渡之战", "挟天子以令诸侯", "建安文学"],
    relatedKeywords: ["丞相", "三国", "曹操", "魏王", "奸雄", "官渡", "诗豪", "唯才是举"]
  },
  {
    id: "8",
    name: "周瑜",
    dynasty: "三国",
    identity: "将军",
    gender: "男",
    achievements: ["赤壁之战", "火烧曹营", "曲有误周郎顾"],
    relatedKeywords: ["将军", "三国", "周瑜", "周郎", "吴国", "赤壁", "美男子", "精通音律"]
  },
  {
    id: "9",
    name: "武则天",
    dynasty: "唐朝",
    identity: "皇帝",
    gender: "女",
    achievements: ["建立武周", "知人善任", "贞观遗风"],
    relatedKeywords: ["皇帝", "唐朝", "武则天", "女皇", "武周", "唯一女皇帝", "无字碑"]
  },
  {
    id: "10",
    name: "李白",
    dynasty: "唐朝",
    identity: "诗人",
    gender: "男",
    achievements: ["静夜思", "将进酒", "蜀道难", "诗仙"],
    relatedKeywords: ["诗人", "唐朝", "李白", "诗仙", "酒仙", "剑客", "浪漫主义", "唐朝"]
  },
  {
    id: "11",
    name: "杜甫",
    dynasty: "唐朝",
    identity: "诗人",
    gender: "男",
    achievements: ["春望", "茅屋为秋风所破歌", "诗圣"],
    relatedKeywords: ["诗人", "唐朝", "杜甫", "诗圣", "现实主义", "忧国忧民", "李白"]
  },
  {
    id: "12",
    name: "白居易",
    dynasty: "唐朝",
    identity: "诗人",
    gender: "男",
    achievements: ["长恨歌", "琵琶行", "新乐府运动"],
    relatedKeywords: ["诗人", "唐朝", "白居易", "诗魔", "长恨歌", "琵琶行", "通俗易懂"]
  },
  {
    id: "13",
    name: "苏轼",
    dynasty: "宋朝",
    identity: "诗人",
    gender: "男",
    achievements: ["赤壁赋", "水调歌头", "东坡肉", "诗词书画"],
    relatedKeywords: ["诗人", "宋朝", "苏轼", "东坡", "苏东坡", "词圣", "豪放派", "美食家"]
  },
  {
    id: "14",
    name: "李清照",
    dynasty: "宋朝",
    identity: "诗人",
    gender: "女",
    achievements: ["如梦令", "声声慢", "婉约派"],
    relatedKeywords: ["诗人", "宋朝", "李清照", "词后", "婉约派", "千古第一才女", "济南"]
  },
  {
    id: "15",
    name: "岳飞",
    dynasty: "宋朝",
    identity: "将军",
    gender: "男",
    achievements: ["精忠报国", "抗击金兵", "岳母刺字", "满江红"],
    relatedKeywords: ["将军", "宋朝", "岳飞", "抗金", "精忠报国", "岳母刺字", "民族英雄"]
  },
  {
    id: "16",
    name: "文天祥",
    dynasty: "宋朝",
    identity: "丞相",
    gender: "男",
    achievements: ["正气歌", "过零丁洋", "留取丹心照汗青"],
    relatedKeywords: ["丞相", "宋朝", "文天祥", "抗元", "正气歌", "民族英雄", "状元"]
  },
  {
    id: "17",
    name: "郑和",
    dynasty: "明朝",
    identity: "太监",
    gender: "男",
    achievements: ["下西洋", "七次远航", "和平使者"],
    relatedKeywords: ["太监", "明朝", "郑和", "下西洋", "航海家", "三宝太监", "和平外交"]
  },
  {
    id: "18",
    name: "戚继光",
    dynasty: "明朝",
    identity: "将军",
    gender: "男",
    achievements: ["抗倭寇", "鸳鸯阵", "戚家军"],
    relatedKeywords: ["将军", "明朝", "戚继光", "抗倭", "戚家军", "鸳鸯阵", "民族英雄"]
  },
  {
    id: "19",
    name: "于谦",
    dynasty: "明朝",
    identity: "丞相",
    gender: "男",
    achievements: ["北京保卫战", "石灰吟", "两袖清风"],
    relatedKeywords: ["丞相", "明朝", "于谦", "北京保卫战", "两袖清风", "粉身碎骨浑不怕"]
  },
  {
    id: "20",
    name: "王阳明",
    dynasty: "明朝",
    identity: "思想家",
    gender: "男",
    achievements: ["心学", "知行合一", "龙场悟道"],
    relatedKeywords: ["思想家", "明朝", "王阳明", "心学", "知行合一", "龙场悟道", "圣人"]
  },
  {
    id: "21",
    name: "秦始皇",
    dynasty: "秦朝",
    identity: "皇帝",
    gender: "男",
    achievements: ["统一六国", "焚书坑儒", "修长城", "统一度量衡"],
    relatedKeywords: ["皇帝", "秦朝", "焚书", "坑儒", "长城", "兵马俑", "郡县制", "始皇帝"]
  },
  {
    id: "22",
    name: "张飞",
    dynasty: "三国",
    identity: "将军",
    gender: "男",
    achievements: ["长坂坡吼退曹军", "义释严颜"],
    relatedKeywords: ["将军", "三国", "张飞", "猛将", "粗中有细", "义释严颜", "桃园三结义"]
  },
  {
    id: "23",
    name: "赵云",
    dynasty: "三国",
    identity: "将军",
    gender: "男",
    achievements: ["长坂坡救阿斗", "单骑救主"],
    relatedKeywords: ["将军", "三国", "赵云", "常胜将军", "单骑救主", "白袍将军", "蜀国"]
  },
  {
    id: "24",
    name: "貂蝉",
    dynasty: "三国",
    identity: "美女",
    gender: "女",
    achievements: ["连环计", "司徒王允义女"],
    relatedKeywords: ["美女", "三国", "貂蝉", "闭月", "连环计", "王允义女", "四大美女"]
  },
  {
    id: "25",
    name: "西施",
    dynasty: "春秋",
    identity: "美女",
    gender: "女",
    achievements: ["东施效颦", "美人计"],
    relatedKeywords: ["美女", "春秋", "西施", "沉鱼", "东施效颦", "美人计", "越国", "四大美女"]
  },
  {
    id: "26",
    name: "王昭君",
    dynasty: "汉朝",
    identity: "美女",
    gender: "女",
    achievements: ["昭君出塞", "和亲匈奴"],
    relatedKeywords: ["美女", "汉朝", "王昭君", "落雁", "昭君出塞", "和亲", "单于", "四大美女"]
  },
  {
    id: "27",
    name: "杨贵妃",
    dynasty: "唐朝",
    identity: "美女",
    gender: "女",
    achievements: ["杨贵妃", "唐明皇宠爱", "马嵬坡"],
    relatedKeywords: ["美女", "唐朝", "杨贵妃", "羞花", "唐明皇", "安史之乱", "马嵬坡", "四大美女"]
  },
  {
    id: "28",
    name: "孙武",
    dynasty: "春秋",
    identity: "军事家",
    gender: "男",
    achievements: ["孙子兵法", "吴国将军"],
    relatedKeywords: ["军事家", "春秋", "孙武", "孙子", "孙子兵法", "兵法之祖", "吴国"]
  },
  {
    id: "29",
    name: "扁鹊",
    dynasty: "春秋",
    identity: "医学家",
    gender: "男",
    achievements: ["望闻问切", "起死回生", "神医"],
    relatedKeywords: ["医学家", "春秋", "扁鹊", "神医", "望闻问切", "起死回生", "名医"]
  },
  {
    id: "30",
    name: "李时珍",
    dynasty: "明朝",
    identity: "医学家",
    gender: "男",
    achievements: ["本草纲目", "重修本草"],
    relatedKeywords: ["医学家", "明朝", "李时珍", "本草纲目", "药圣", "医学巨著"]
  },
  {
    id: "31",
    name: "张仲景",
    dynasty: "东汉",
    identity: "医学家",
    gender: "男",
    achievements: ["伤寒杂病论", "医圣"],
    relatedKeywords: ["医学家", "东汉", "张仲景", "医圣", "伤寒杂病论", "坐堂医生"]
  },
  {
    id: "32",
    name: "华佗",
    dynasty: "东汉",
    identity: "医学家",
    gender: "男",
    achievements: ["麻沸散", "五禽戏", "神医"],
    relatedKeywords: ["医学家", "东汉", "华佗", "神医", "麻沸散", "五禽戏", "外科鼻祖"]
  },
  {
    id: "33",
    name: "孔子",
    dynasty: "春秋",
    identity: "思想家",
    gender: "男",
    achievements: ["儒家学派", "论语", "有教无类", "周游列国"],
    relatedKeywords: ["思想家", "春秋", "孔子", "儒家", "论语", "至圣先师", "教育家", "周游列国"]
  },
  {
    id: "34",
    name: "老子",
    dynasty: "春秋",
    identity: "思想家",
    gender: "男",
    achievements: ["道德经", "道家学派", "无为而治"],
    relatedKeywords: ["思想家", "春秋", "老子", "道家", "道德经", "太上老君", "无为而治"]
  },
  {
    id: "35",
    name: "孟子",
    dynasty: "战国",
    identity: "思想家",
    gender: "男",
    achievements: ["儒家学派", "民为本", "性善论"],
    relatedKeywords: ["思想家", "战国", "孟子", "儒家", "亚圣", "民为本", "性善论"]
  },
  {
    id: "36",
    name: "韩非子",
    dynasty: "战国",
    identity: "思想家",
    gender: "男",
    achievements: ["法家学派", "韩非子", "依法治国"],
    relatedKeywords: ["思想家", "战国", "韩非子", "法家", "依法治国", "孤愤", "说难"]
  },
  {
    id: "37",
    name: "墨子",
    dynasty: "战国",
    identity: "思想家",
    gender: "男",
    achievements: ["墨家学派", "兼爱非攻", "止楚攻宋"],
    relatedKeywords: ["思想家", "战国", "墨子", "墨家", "兼爱非攻", "止楚攻宋", "工匠精神"]
  },
  {
    id: "38",
    name: "庄子",
    dynasty: "战国",
    identity: "思想家",
    gender: "男",
    achievements: ["道家学派", "逍遥游", "蝴蝶梦"],
    relatedKeywords: ["思想家", "战国", "庄子", "道家", "逍遥游", "梦蝴蝶", "南华真人"]
  },
  {
    id: "39",
    name: "荀子",
    dynasty: "战国",
    identity: "思想家",
    gender: "男",
    achievements: ["儒家学派", "性恶论", "劝学"],
    relatedKeywords: ["思想家", "战国", "荀子", "儒家", "性恶论", "劝学", "后圣"]
  },
  {
    id: "40",
    name: "张仪",
    dynasty: "战国",
    identity: "纵横家",
    gender: "男",
    achievements: ["连横破纵", "游说六国", "外交家"],
    relatedKeywords: ["纵横家", "战国", "张仪", "连横", "外交家", "游说", "秦国", "破纵连横"]
  },
  {
    id: "41",
    name: "苏秦",
    dynasty: "战国",
    identity: "纵横家",
    gender: "男",
    achievements: ["合纵抗秦", "游说六国", "身佩六国相印"],
    relatedKeywords: ["纵横家", "战国", "苏秦", "合纵", "六国相印", "外交家", "游说"]
  },
  {
    id: "42",
    name: "吕不韦",
    dynasty: "战国",
    identity: "商人",
    gender: "男",
    achievements: ["奇货可居", "编吕氏春秋", "秦始皇仲父"],
    relatedKeywords: ["商人", "战国", "吕不韦", "奇货可居", "吕氏春秋", "秦始皇仲父", "政治家"]
  },
  {
    id: "43",
    name: "范蠡",
    dynasty: "春秋",
    identity: "政治家",
    gender: "男",
    achievements: ["辅佐越王勾践", "功成身退", "经商成为陶朱公"],
    relatedKeywords: ["政治家", "春秋", "范蠡", "越王勾践", "陶朱公", "商圣", "功成身退", "西施"]
  },
  {
    id: "44",
    name: "勾践",
    dynasty: "春秋",
    identity: "皇帝",
    gender: "男",
    achievements: ["卧薪尝胆", "三千越甲可吞吴"],
    relatedKeywords: ["皇帝", "春秋", "勾践", "卧薪尝胆", "越王", "三千越甲", "灭吴"]
  },
  {
    id: "45",
    name: "夫差",
    dynasty: "春秋",
    identity: "皇帝",
    gender: "男",
    achievements: ["吴王夫差", "打败越国", "北上伐齐"],
    relatedKeywords: ["皇帝", "春秋", "夫差", "吴王", "打败越国", "伍子胥", "争霸"]
  },
  {
    id: "46",
    name: "伯牙",
    dynasty: "春秋",
    identity: "音乐家",
    gender: "男",
    achievements: ["俞伯牙", "高山流水遇知音"],
    relatedKeywords: ["音乐家", "春秋", "伯牙", "俞伯牙", "高山流水", "知音", "琴师"]
  },
  {
    id: "47",
    name: "钟子期",
    dynasty: "春秋",
    identity: "音乐家",
    gender: "男",
    achievements: ["高山流水遇知音", "俞伯牙知音"],
    relatedKeywords: ["音乐家", "春秋", "钟子期", "高山流水", "知音", "樵夫", "俞伯牙"]
  },
  {
    id: "48",
    name: "鲁班",
    dynasty: "春秋",
    identity: "工匠",
    gender: "男",
    achievements: ["木匠祖师", "鲁班锁", "锯子发明"],
    relatedKeywords: ["工匠", "春秋", "鲁班", "木匠祖师", "鲁班锁", "锯子", "发明家"]
  },
  {
    id: "49",
    name: "蔡伦",
    dynasty: "东汉",
    identity: "工匠",
    gender: "男",
    achievements: ["改进造纸术", "蔡侯纸"],
    relatedKeywords: ["工匠", "东汉", "蔡伦", "造纸术", "蔡侯纸", "四大发明", "改进技术"]
  },
  {
    id: "50",
    name: "毕昇",
    dynasty: "北宋",
    identity: "工匠",
    gender: "男",
    achievements: ["发明活字印刷术", "胶泥活字"],
    relatedKeywords: ["工匠", "北宋", "毕昇", "活字印刷", "四大发明", "印刷术", "胶泥活字"]
  },
  {
    id: "51",
    name: "成吉思汗",
    dynasty: "元朝",
    identity: "皇帝",
    gender: "男",
    achievements: ["统一蒙古", "建立蒙古帝国", "西征欧洲"],
    relatedKeywords: ["皇帝", "元朝", "成吉思汗", "蒙古", "统一蒙古", "一代天骄", "草原霸主"]
  },
  {
    id: "52",
    name: "忽必烈",
    dynasty: "元朝",
    identity: "皇帝",
    gender: "男",
    achievements: ["建立元朝", "定都大都", "统一中国"],
    relatedKeywords: ["皇帝", "元朝", "忽必烈", "元世祖", "大都", "北京", "统一中国", "蒙古"]
  },
  {
    id: "53",
    name: "康熙",
    dynasty: "清朝",
    identity: "皇帝",
    gender: "男",
    achievements: ["平三藩", "收台湾", "抗沙俄", "康乾盛世"],
    relatedKeywords: ["皇帝", "清朝", "康熙", "康熙帝", "康乾盛世", "千古一帝", "少年天子", "擒鳌拜"]
  },
  {
    id: "54",
    name: "乾隆",
    dynasty: "清朝",
    identity: "皇帝",
    gender: "男",
    achievements: ["康乾盛世", "十全武功", "微服私访"],
    relatedKeywords: ["皇帝", "清朝", "乾隆", "乾隆帝", "康乾盛世", "十全武功", "风流天子", "盖章狂人"]
  },
  {
    id: "55",
    name: "慈禧",
    dynasty: "清朝",
    identity: "太后",
    gender: "女",
    achievements: ["垂帘听政", "辛酉政变", "掌握清朝实权"],
    relatedKeywords: ["太后", "清朝", "慈禧", "西太后", "垂帘听政", "辛酉政变", "掌权", "老佛爷"]
  },
  {
    id: "56",
    name: "武松",
    dynasty: "北宋",
    identity: "好汉",
    gender: "男",
    achievements: ["景阳冈打虎", "为兄报仇", "梁山好汉"],
    relatedKeywords: ["好汉", "北宋", "武松", "打虎", "梁山", "武松打虎", "行者", "兄弟情义"]
  },
  {
    id: "57",
    name: "林冲",
    dynasty: "北宋",
    identity: "将军",
    gender: "男",
    achievements: ["梁山泊", "豹子头林冲", "风雪山神庙"],
    relatedKeywords: ["将军", "北宋", "林冲", "豹子头", "梁山", "风雪山神庙", "东京八十万禁军教头"]
  },
  {
    id: "58",
    name: "李世民",
    dynasty: "唐朝",
    identity: "皇帝",
    gender: "男",
    achievements: ["玄武门之变", "贞观之治", "天可汗"],
    relatedKeywords: ["皇帝", "唐朝", "李世民", "唐太宗", "玄武门", "贞观之治", "天可汗", "千古一帝"]
  },
  {
    id: "59",
    name: "朱元璋",
    dynasty: "明朝",
    identity: "皇帝",
    gender: "男",
    achievements: ["建立明朝", "推翻元朝", "洪武之治"],
    relatedKeywords: ["皇帝", "明朝", "朱元璋", "洪武", "明太祖", "乞丐皇帝", "推翻元朝", "开国皇帝"]
  },
  {
    id: "60",
    name: "朱棣",
    dynasty: "明朝",
    identity: "皇帝",
    gender: "男",
    achievements: ["靖难之役", "迁都北京", "编永乐大典"],
    relatedKeywords: ["皇帝", "明朝", "朱棣", "明成祖", "永乐", "靖难之役", "迁都北京", "郑和下西洋"]
  }
];
