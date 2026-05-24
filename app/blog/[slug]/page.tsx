import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { getAllPosts, getPost, MarkdownContent } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: `/blog/${post.slug}`
    },
    openGraph: {
      title: `${post.title}｜${siteConfig.name}`,
      description: post.description,
      type: "article",
      images: [{ url: post.ogImage, width: 1200, height: 760, alt: post.title }],
      publishedTime: post.date,
      authors: [siteConfig.name],
      url: `/blog/${post.slug}`
    }
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-paper dark:bg-[#080808]">
      <Header />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-32">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink/56 transition hover:text-ink dark:text-white/48 dark:hover:text-white"
        >
          <ArrowLeft size={16} />
          返回博客
        </Link>
        <article className="mt-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-ink/46 dark:text-white/42">
            <span>{post.category}</span>
            <span>{post.date}</span>
            <span>{post.readingTime}</span>
          </div>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-ink dark:text-white sm:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 text-xl leading-9 text-ink/58 dark:text-white/54">
            {post.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-ink/10 bg-white px-3 py-1 text-sm text-ink/58 dark:border-white/10 dark:bg-white/5 dark:text-white/52"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm dark:border-white/10 dark:bg-white/5">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-12">
            <MarkdownContent content={post.content} />
          </div>
        </article>
      </main>
    </div>
  );
}
