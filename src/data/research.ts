export type ArticleCategory =
  | "零师专题"
  | "交易心理"
  | "交易认知"
  | "缠论实战"
  | "市场拆解";

export interface ResearchArticle {
  id: string;
  title: string;
  summary: string;
  url: string;
  category: ArticleCategory;
  date?: string;
}

export const articleCategories: ArticleCategory[] = [
  "零师专题",
  "交易心理",
  "交易认知",
  "缠论实战",
  "市场拆解",
];

export const researchArticles: ResearchArticle[] = [
  {
    id: "art-30",
    title: "做交易情绪容易崩溃的人，先戒掉这两件事：一个关于嘴，一个关于比",
    summary: "系统没问题，是心乱了",
    url: "https://mp.weixin.qq.com/s/19PDH_l16GoJ6S586nlCQQ",
    category: "交易心理",
    date: "2026-08-14",
  },
  {
    id: "art-29",
    title: "学了 10 年交易，我终于明白：你在交易里学的东西，90% 跟赚钱没关系",
    summary: "交易真正的难题，从来不是知识不够",
    url: "https://mp.weixin.qq.com/s/nmexWgwpeEZUOaMPJ1JpsA",
    category: "交易认知",
    date: "2026-08-12",
  },
  {
    id: "art-15",
    title: "深度长文：零师（000 师）到底是谁？这可能是全网最完整的一次回答",
    summary: "系统梳理零师缠论体系的渊源与实战脉络",
    url: "https://mp.weixin.qq.com/s/fsXZEaC5BgyjALn1twlO3w",
    category: "零师专题",
  },
  {
    id: "art-16",
    title: "看零师才是学缠的最好出路",
    summary: "为什么跳过碎片化二手解读、直接学零师同构笔更高效",
    url: "https://mp.weixin.qq.com/s/HK1Jo_qReajgfxJwTJk9BA",
    category: "零师专题",
  },
  {
    id: "art-27",
    title: "一条知乎评论，让我决定重新聊聊零师这个人",
    summary: "",
    url: "https://mp.weixin.qq.com/s/hRBtQOb85lZZUR8a7LOsTw",
    category: "零师专题",
  },
  {
    id: "art-13",
    title: "缠论实战思考（四）：我研究缠论十年，才敢说搞懂了他仓位管理的精髓（口语解析版）",
    summary: "",
    url: "https://mp.weixin.qq.com/s/gYhMILXcKfZb_7w-VmWATA",
    category: "缠论实战",
  },
  {
    id: "art-06",
    title: "只要设止损必被精准扫到？拆解一个知乎新手的问题",
    summary: "",
    url: "https://mp.weixin.qq.com/s/0BYIZdekLFU4AcPumF9iyg",
    category: "缠论实战",
  },
  {
    id: "art-07",
    title: "伯克利研究了 6 万个账户才发现，交易中最贵的三个字：闲不住",
    summary: "",
    url: "https://mp.weixin.qq.com/s/IflKEbCLyogPVnVs-vqLMw",
    category: "交易心理",
  },
  {
    id: "art-08",
    title: "禅师：K 线即人性，一「缠」照见贪嗔痴慢疑。我当时却不信......",
    summary: "",
    url: "https://mp.weixin.qq.com/s/BxX9mShCNMUCTtKqKgOyUQ",
    category: "交易认知",
  },
  {
    id: "art-09",
    title: "炒股让你明白了什么真理？",
    summary: "",
    url: "https://mp.weixin.qq.com/s/4UzIM3OywUL8c2M6naCmPg",
    category: "交易认知",
  },
  {
    id: "art-25",
    title: "5 个月 500%，两年 225 倍：X 上那个白毛女股神 Serenity，她的方法、战绩、持仓、风险，全部摊开",
    summary: "",
    url: "https://mp.weixin.qq.com/s/VMgwfaeNFgmqDxRxZYDTUg",
    category: "市场拆解",
  },
  {
    id: "art-26",
    title: "A 股收割机全拆解：量化为什么专挑散户扎堆的股票下手？又是怎么算出你会在 9 块割肉的？",
    summary: "",
    url: "https://mp.weixin.qq.com/s/Yb2Tn8KTEwoV6pkgY30oDA",
    category: "市场拆解",
  },
  {
    id: "art-28",
    title: "2013 年全仓 50 万，2015 年涨到 140 万他没走。后来跌到 1.88 元。整整十年。",
    summary: "",
    url: "https://mp.weixin.qq.com/s/MVvROeuDRodCjYzK6O_u0Q",
    category: "交易心理",
  },
];
