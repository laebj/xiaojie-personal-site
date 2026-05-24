import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/Header";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "博客",
  description:
    "杨小杰关于 AI 工作流、自由职业、内容表达、个人 IP 和小项目变现的长期记录。",
  alternates: {
    canonical: "/blog"
  }
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-paper dark:bg-[#080808]">
      <Header />
      <main className="mx-auto max-w-5xl px-5 pb-24 pt-32">
        <section className="mx-auto max-w-3xl animate-fade-up text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/45 dark:text-white/40">
            Journal
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink dark:text-white sm:text-6xl">
            思考、工具和自由工作的长期记录
          </h1>
          <p className="mt-6 text-lg leading-8 text-ink/58 dark:text-white/56">
            用 Markdown 写文章，自动生成列表和详情页。少一点包装，多一点清晰。
          </p>
        </section>

        <section className="mt-16 grid gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group border-t border-ink/10 py-8 transition dark:border-white/10 md:grid md:grid-cols-[240px_1fr] md:gap-8"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-ink/10 bg-white dark:border-white/10 dark:bg-white/5">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(min-width: 768px) 240px, 100vw"
                  className="object-cover opacity-95 transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-6 md:mt-0">
                <div className="flex flex-wrap items-center gap-3 text-sm text-ink/45 dark:text-white/42">
                  <span>{post.category}</span>
                  <span>{post.date}</span>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink transition group-hover:text-ocean dark:text-white dark:group-hover:text-white/72 sm:text-3xl">
                  {post.title}
                </h2>
                <p className="mt-4 max-w-2xl leading-7 text-ink/58 dark:text-white/54">
                  {post.description}
                </p>
              </div>
            </Link>
          ))}
        </section>
      </main>
      <footer className="border-t border-ink/10 bg-white dark:border-white/10 dark:bg-[#080808]">
        <div className="mx-auto max-w-5xl px-5 py-10 text-sm text-ink/56 dark:text-white/40">
          © {new Date().getFullYear()} {siteConfig.name}
        </div>
      </footer>
    </div>
  );
}
