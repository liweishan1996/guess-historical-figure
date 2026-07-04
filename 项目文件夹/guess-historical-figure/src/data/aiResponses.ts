import { historicalFigures } from './historicalFigures';

export type AIResponse = "是" | "不是" | "不确定" | "无关" | "猜对了";

export interface QAPair {
  keywords: string[];
  response: AIResponse;
  description?: string;
}

export interface FigureAttribute {
  attribute: string;
  values: string[];
  qaPairs: QAPair[];
}

// 通用问答对库（不包含朝代，因为朝代需要针对具体人物）
export const commonQAPairs: QAPair[] = [
  // 性别相关
  { keywords: ["男", "男性", "男人", "公子", "先生"], response: "是", description: "是男性" },
  { keywords: ["女", "女性", "女人", "小姐", "女士"], response: "不是", description: "不是女性" },

  // 身份相关
  { keywords: ["皇帝", "天子", "皇上", "万岁", "陛下", "皇"], response: "是", description: "是皇帝" },
  { keywords: ["诗人", "词人", "诗", "词"], response: "是", description: "是诗人" },
  { keywords: ["将军", "将领", "武将", "武官", "将军"], response: "是", description: "是将军" },
  { keywords: ["丞相", "宰相", "相国", "相爷"], response: "是", description: "是丞相" },
  { keywords: ["思想家", "哲学家", "儒", "道"], response: "是", description: "是思想家" },
  { keywords: ["医学家", "医生", "郎中", "药", "医"], response: "是", description: "是医学家" },
  { keywords: ["军事家", "兵法", "战术"], response: "是", description: "是军事家" },
  { keywords: ["美女", "美人", "佳人", "娇娘"], response: "是", description: "是美女" },
  { keywords: ["太监", "宦官", "阉人"], response: "是", description: "是太监" },
  { keywords: ["商人", "商贾", "买卖人"], response: "是", description: "是商人" },
  { keywords: ["工匠", "匠人", "手艺"], response: "是", description: "是工匠" },
  { keywords: ["音乐家", "乐师", "琴师"], response: "是", description: "是音乐家" },
  { keywords: ["纵横家", "说客", "辩士"], response: "是", description: "是纵横家" },
  { keywords: ["政治家", "政客"], response: "是", description: "是政治家" },

  // 功绩相关
  { keywords: ["统一", "统一六国", "统一中国"], response: "是", description: "有统一功绩" },
  { keywords: ["长城", "修长城", "建长城"], response: "是", description: "与长城有关" },
  { keywords: ["抵抗", "抗击", "入侵", "外敌"], response: "是", description: "有抗敌功绩" },
  { keywords: ["起义", "造反", "革命"], response: "是", description: "有起义经历" },
  { keywords: ["改革", "变法", "维新"], response: "是", description: "有改革事迹" },
  { keywords: ["和亲", "和亲政策"], response: "是", description: "与和亲有关" },
  { keywords: ["航海", "下西洋", "出海"], response: "是", description: "有航海功绩" },
  { keywords: ["写作", "著书", "写", "作品"], response: "是", description: "有著作" },
  { keywords: ["战争", "打仗", "战役", "大战"], response: "是", description: "参与过战争" },
  { keywords: ["书法", "写字", "书法家"], response: "是", description: "擅长书法" },
  { keywords: ["绘画", "画画", "画师"], response: "是", description: "擅长绘画" },
  { keywords: ["音乐", "弹琴", "乐器"], response: "是", description: "精通音乐" },

  // 负面相关
  { keywords: ["昏君", "暴君", "残暴", "荒淫"], response: "不是", description: "不是昏暴之君" },
  { keywords: ["卖国", "叛国", "投降"], response: "不是", description: "没有卖国行为" },
  { keywords: ["奸臣", "小人", "汉奸"], response: "不是", description: "不是奸臣" },
  { keywords: ["造反", "叛乱", "起义"], response: "不是", description: "没有造反" },

  // 无关问题
  { keywords: ["吃的", "食物", "美食", "好吃"], response: "无关", description: "与饮食无关" },
  { keywords: ["今天", "明天", "日期", "时间"], response: "无关", description: "与时间无关" },
  { keywords: ["天气", "下雨", "晴天", "气候"], response: "无关", description: "与天气无关" },
  { keywords: ["颜色", "红色", "蓝色", "彩色"], response: "无关", description: "与颜色无关" },
  { keywords: ["数字", "一", "二", "三", "数字"], response: "无关", description: "与数字无关" },
  { keywords: ["地点", "地方", "城市", "国家"], response: "无关", description: "与地点无关" },

  // 通用不确定
  { keywords: ["可能", "大概", "也许"], response: "不确定", description: "无法确定" },
  { keywords: ["是否", "有没有", "是不是"], response: "不确定", description: "需要更多信息" },
];

// 根据人物属性生成特定问答对
export function generateFigureQA(figure: {
  name: string;
  dynasty: string;
  identity: string;
  gender: "男" | "女";
  achievements: string[];
  relatedKeywords: string[];
}): QAPair[] {
  const pairs: QAPair[] = [];

  // 添加人物的特定信息
  // 朝代 - 精确匹配
  const dynastyKeywords = [
    figure.dynasty,
    figure.dynasty.replace("朝", ""),
    figure.dynasty.replace("时期", ""),
    figure.dynasty.replace("代", ""),
  ].filter(Boolean);

  pairs.push({
    keywords: dynastyKeywords,
    response: "是",
    description: `属于${figure.dynasty}`
  });

  // 其他朝代的关键词返回"不是"
  const allDynasties = ["秦朝", "汉朝", "三国", "唐朝", "宋朝", "明朝", "清朝", "元朝", "春秋", "战国", "东汉", "北宋", "南宋"];
  allDynasties.forEach(dynasty => {
    if (dynasty !== figure.dynasty) {
      const otherDynastyKeywords = [dynasty, dynasty.replace("朝", ""), dynasty.replace("时期", ""), dynasty.replace("代", "")];
      pairs.push({
        keywords: otherDynastyKeywords,
        response: "不是",
        description: `不属于${dynasty}`
      });
    }
  });

  // 性别
  if (figure.gender === "男") {
    pairs.push({ keywords: ["男性", "男人", "男"], response: "是" });
    pairs.push({ keywords: ["女性", "女人", "女"], response: "不是" });
  } else {
    pairs.push({ keywords: ["女性", "女人", "女"], response: "是" });
    pairs.push({ keywords: ["男性", "男人", "男"], response: "不是" });
  }

  // 身份
  pairs.push({
    keywords: [figure.identity],
    response: "是",
    description: `是${figure.identity}`
  });

  // 功绩关键词匹配
  figure.relatedKeywords.forEach(keyword => {
    const existingIndex = pairs.findIndex(p => p.keywords.includes(keyword));
    if (existingIndex === -1) {
      pairs.push({
        keywords: [keyword],
        response: "是",
        description: `与${keyword}相关`
      });
    }
  });

  // 添加人物名称作为猜对检测
  pairs.push({
    keywords: [figure.name],
    response: "猜对了",
    description: "猜对了！"
  });

  // 添加可能的别名或简称
  if (figure.name.length > 2) {
    const shortName = figure.name.slice(1);
    pairs.push({
      keywords: [shortName],
      response: "不确定",
      description: "可能是简称"
    });
  }

  return pairs;
}

// 匹配问题的响应
export function matchQuestion(
  question: string,
  figure: {
    name: string;
    dynasty: string;
    identity: string;
    gender: "男" | "女";
    achievements: string[];
    relatedKeywords: string[];
  }
): AIResponse {
  const normalizedQuestion = question.toLowerCase().replace(/[？?，。！!]/g, "");

  // 首先检查是否是直接猜测人物名称（精确匹配当前人物）
  if (normalizedQuestion.includes(figure.name.toLowerCase())) {
    return "猜对了";
  }

  // 检查是否提到其他人物名称（如果是，返回"不是"）
  // 注意：这里只检查其他人物，不检查当前人物（已在上面检查）
  const otherFigures = historicalFigures.filter(f => f.name !== figure.name);
  for (const other of otherFigures) {
    if (normalizedQuestion.includes(other.name.toLowerCase())) {
      return "不是";
    }
  }

  // 检查是否匹配任何已知关键词
  const allPairs = [
    ...commonQAPairs,
    ...generateFigureQA(figure)
  ];

  for (const pair of allPairs) {
    for (const keyword of pair.keywords) {
      if (normalizedQuestion.includes(keyword.toLowerCase())) {
        return pair.response;
      }
    }
  }

  // 默认返回不确定
  return "不确定";
}

// 判断是否是猜测（包含"是...吗"格式的问题通常不是直接猜测）
export function isGuessAttempt(question: string): boolean {
  const normalized = question.replace(/[？?，。！!]/g, "").trim();
  // 简短的、像是名字的输入可能是猜测
  if (normalized.length >= 2 && normalized.length <= 6 && !normalized.includes("吗")) {
    return true;
  }
  return false;
}
