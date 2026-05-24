import { imagePath } from "@/lib/site";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  category: string;
  image: string;
  tags: string[];
  content: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "ordinary-people-ai-income-system",
    title: "普通人如何用 AI 建立赚钱能力",
    description:
      "从工具焦虑里退一步，把 AI 用在表达、交付、验证和复盘这四个关键动作上。",
    date: "2026-05-24",
    readingTime: "5 分钟",
    category: "AI 工作流",
    image: imagePath("/images/blog-ai.jpg"),
    tags: ["AI", "自由职业", "赚钱系统"],
    content: [
      "普通人使用 AI，最容易掉进工具清单的陷阱：收藏很多、试用很多，但真正沉淀下来的能力很少。",
      "我更关心的是 AI 能不能参与到一个完整的赚钱闭环里：发现问题、表达观点、做出交付、拿到反馈、继续迭代。",
      "如果每天只做一件事，我会选择把一个真实经验写清楚。AI 可以帮我拆结构、补盲区、做标题和改稿，但判断仍然要来自自己的生活。",
      "赚钱能力不是某一个爆款工具带来的，而是你能不能持续把经验变成别人愿意信任、保存、分享和购买的东西。"
    ]
  },
  {
    slug: "freelancer-day-operating-system",
    title: "自由职业者的一天应该怎么过",
    description:
      "没有老板和打卡之后，更需要一套轻量但稳定的日常操作系统。",
    date: "2026-05-18",
    readingTime: "4 分钟",
    category: "自由职业",
    image: imagePath("/images/blog-freelance.jpg"),
    tags: ["日常系统", "行动力", "复盘"],
    content: [
      "自由职业最难的地方，不是时间不够，而是时间变得没有边界。一天可以很自由，也可以很快散掉。",
      "我现在会把一天分成三个区块：上午做最需要脑力的产出，下午做沟通、学习和项目推进，晚上只做复盘和轻量整理。",
      "这套节奏不追求完美，它追求的是第二天还能继续。自由职业不是每天都热血，而是低能量时也能保留一个最小动作。",
      "当你能稳定重复这些小动作，内容、项目、案例和收入才会慢慢接上。"
    ]
  },
  {
    slug: "personal-brand-trust",
    title: "个人 IP 的核心不是人设，而是信任感",
    description:
      "比起包装一个完美人设，更重要的是长期展示你的判断、行动和真实变化。",
    date: "2026-05-10",
    readingTime: "6 分钟",
    category: "内容表达",
    image: imagePath("/images/blog-brand.jpg"),
    tags: ["个人 IP", "信任", "内容"],
    content: [
      "很多人一提个人 IP，就会先想头像、定位、简介和视觉风格。这些都重要，但它们不是最核心的东西。",
      "真正让别人记住你的，是你反复展示出来的判断力：你怎么看问题、怎么做选择、怎么承认错误、怎么持续行动。",
      "信任感不是一句口号，而是每一条内容都能让人感到：这个人真的在做，真的在想，也真的在更新自己。",
      "所以我更愿意把个人网站当成一个长期档案，而不是一个静态名片。"
    ]
  }
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
