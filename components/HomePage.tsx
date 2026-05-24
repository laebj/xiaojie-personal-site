import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Bot,
  NotebookPen,
  Rocket,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { Header } from "@/components/Header";
import { HeroVisual } from "@/components/HeroVisual";

const workItems = [
  {
    icon: Bot,
    title: "AI 工作流",
    body: "研究普通人如何用 ChatGPT、Codex、自动化工具提升表达、建站、内容和赚钱效率。"
  },
  {
    icon: NotebookPen,
    title: "内容表达",
    body: "把个人经历、思考、信息差和商业观察，变成持续输出的文章、短视频和小红书内容。"
  },
  {
    icon: TrendingUp,
    title: "小项目变现",
    body: "用低成本方式测试数字产品、模板、个人服务、工具站和跨境生意机会。"
  }
];

const topics = [
  "普通人如何用 AI 建立赚钱能力",
  "自由职业者的一天应该怎么过",
  "个人 IP、表达能力和信任感",
  "海外互联网、信息差和小生意",
  "从低能量到稳定行动的系统",
  "AI 工具实测和真实案例"
];

const projects = [
  {
    title: "AI 普通人赚钱实验室",
    body: "记录 AI 工具、项目案例、变现路径和实操复盘。",
    status: "准备中",
    tone: "bg-rust/12 text-rust"
  },
  {
    title: "小红书 / 抖音内容模板库",
    body: "把选题、标题、封面、脚本做成可复用模板。",
    status: "MVP",
    tone: "bg-ocean/12 text-ocean"
  },
  {
    title: "个人成长公开日记",
    body: "每天记录行动、认知、身体状态和赚钱进展。",
    status: "长期更新",
    tone: "bg-moss/15 text-moss"
  }
];

export function HomePage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-paper dark:bg-[#080808] dark:text-white">
      <Header />
      <main id="home" className="pt-24">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:py-24">
          <div className="animate-fade-up">
            <p className="mb-5 inline-flex rounded-full border border-ink/10 bg-white px-4 py-2 text-sm text-ink/62 shadow-sm">
              AI · 表达 · 自由职业 · 普通人赚钱
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              把混乱的经历，变成清醒的生产力。
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-ink/66 sm:text-lg">
              我是杨小杰，一个正在用 AI、内容表达和互联网工具，重新建立赚钱能力的自由个体。我记录普通人如何从迷茫、低能量、信息差里，慢慢长出自己的系统。
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#ideas"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-6 py-4 font-medium text-white transition hover:bg-ocean"
              >
                看内容方向 <ArrowRight size={18} />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-ink/15 bg-white px-6 py-4 font-medium text-ink transition hover:border-ink/30"
              >
                读最新博客 <Sparkles size={18} />
              </Link>
            </div>
          </div>
          <HeroVisual />
        </section>

        <section id="about" className="border-y border-ink/10 bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-3 md:py-20">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-rust">
                About
              </p>
              <h2 className="mt-3 text-3xl font-black">关于我</h2>
            </div>
            <div className="space-y-5 text-lg leading-9 text-ink/66 md:col-span-2">
              <p>
                我不想只做一个“学了很多但没有积累”的人。我更想把每天的思考、试错、工具使用和赚钱实验，沉淀成可以被别人看到、信任和购买的东西。
              </p>
              <p>
                这个网站是我的数字基地：记录我如何使用 AI 做内容、做工具、做个人
                IP，以及普通人如何找到自己的位置。
              </p>
            </div>
          </div>
        </section>

        <section id="work" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-rust">
            What I Do
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            我现在专注的 3 件事
          </h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {workItems.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-[24px] border border-ink/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-moss/12 text-moss">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                  <p className="mt-3 leading-7 text-ink/64">{item.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="ideas" className="bg-ink text-white">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#f1c9a7]">
              Content
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              我会持续写这些主题
            </h2>
            <div className="mt-9 grid gap-4 md:grid-cols-2">
              {topics.map((topic) => (
                <div
                  key={topic}
                  className="rounded-[22px] border border-white/10 bg-white/[0.06] p-5 text-white/86"
                >
                  {topic}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-rust">
                Projects
              </p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                可以逐步做出来的项目
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-semibold text-ocean"
            >
              查看博客 <ArrowRight size={17} />
            </Link>
          </div>
          <div className="mt-9 space-y-4">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col gap-4 rounded-[24px] border border-ink/10 bg-white p-6 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h3 className="text-xl font-black">{project.title}</h3>
                  <p className="mt-2 text-ink/64">{project.body}</p>
                </div>
                <span
                  className={`w-fit rounded-full px-4 py-2 text-sm font-bold ${project.tone}`}
                >
                  {project.status}
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-16 md:pb-20">
          <div className="overflow-hidden rounded-[28px] bg-ink p-8 text-white sm:p-10 md:p-14">
            <div className="max-w-4xl">
              <Rocket className="mb-7 text-[#f1c9a7]" size={34} />
              <h2 className="text-3xl font-black leading-tight tracking-tight md:text-5xl">
                我相信：普通人的逆袭，不是突然开挂，而是每天多积累一点可复用的东西。
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/72">
                一个页面、一篇文章、一个模板、一个产品、一个案例。持续半年，人生会开始变得不一样。
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-rust">
                Blog
              </p>
              <h2 className="mt-3 text-3xl font-black dark:text-white">
                最新文章
              </h2>
            </div>
            <Link href="/blog" className="font-semibold text-ocean dark:text-white/70">
              全部文章
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="overflow-hidden rounded-[24px] border border-ink/10 bg-white transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm font-bold text-rust">{post.category}</p>
                  <h3 className="mt-3 text-xl font-black leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 leading-7 text-ink/62">
                    {post.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact" className="border-t border-ink/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-5 py-12 md:flex-row">
          <div>
            <h2 className="text-2xl font-black">杨小杰</h2>
            <p className="mt-3 text-ink/62">AI 自由个体｜内容表达｜小项目变现</p>
          </div>
          <div className="space-y-2 text-ink/62">
            <p>邮箱：{siteConfig.email}</p>
            <p>微信 / 小红书 / YouTube：这里换成你的账号</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
