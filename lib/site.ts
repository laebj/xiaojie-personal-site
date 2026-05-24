export const siteConfig = {
  name: "杨小杰",
  title: "杨小杰｜AI 自由个体",
  description:
    "一个普通人用 AI、表达和互联网工具重新建立赚钱能力的个人网站。",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://laebj.github.io/xiaojie-personal-site",
  email: "xiaojieyang666@gmail.com",
  keywords: [
    "杨小杰",
    "AI 自由个体",
    "普通人赚钱",
    "AI 工作流",
    "个人 IP",
    "内容表达",
    "小项目变现"
  ]
};

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function imagePath(path: `/images/${string}`) {
  return `${basePath}${path}`;
}

export const navItems = [
  { href: "/#about", label: "关于我" },
  { href: "/#work", label: "我在做什么" },
  { href: "/#ideas", label: "内容方向" },
  { href: "/#projects", label: "项目" },
  { href: "/blog", label: "博客" }
];
