import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { posts } from "@/content/posts";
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
  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <main className="mx-auto max-w-6xl px-5 pb-20 pt-32">
        <section className="max-w-3xl animate-fade-up">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-rust">
            Blog
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">
            把每天的行动，变成能被复用的文章。
          </h1>
          <p className="mt-6 text-lg leading-8 text-ink/66">
            这里会持续记录 AI 工具、内容表达、自由职业节奏、个人 IP 和小项目变现的真实复盘。
          </p>
        </section>

        <section className="mt-12 grid gap-5">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-[26px] border border-ink/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="grid gap-0 md:grid-cols-[280px_1fr]">
                <div className="relative aspect-[16/10] md:aspect-auto md:h-full">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 768px) 280px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-5 p-6 sm:p-7 md:flex-row md:items-center md:justify-between">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-ink/52">
                      <span className="font-bold text-rust">
                        {post.category}
                      </span>
                      <span>{post.date}</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
                      {post.title}
                    </h2>
                    <p className="mt-3 leading-7 text-ink/64">
                      {post.description}
                    </p>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition group-hover:bg-ocean">
                    <ArrowRight size={18} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </main>
      <footer className="border-t border-ink/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-10 text-sm text-ink/56">
          © {new Date().getFullYear()} {siteConfig.name}
        </div>
      </footer>
    </div>
  );
}
