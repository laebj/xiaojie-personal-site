import fs from "node:fs";
import path from "node:path";
import React from "react";
import { imagePath } from "@/lib/site";

const postsDirectory = path.join(process.cwd(), "content/blog");

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  category: string;
  image: string;
  ogImage: string;
  tags: string[];
  content: string;
};

type Frontmatter = Omit<BlogPost, "slug" | "readingTime" | "content">;

function parseFrontmatter(fileContent: string) {
  const match = fileContent.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);

  if (!match) {
    throw new Error("Markdown post is missing frontmatter.");
  }

  const frontmatter = match[1].split("\n").reduce<Record<string, unknown>>(
    (values, line) => {
      const separatorIndex = line.indexOf(":");

      if (separatorIndex === -1) {
        return values;
      }

      const key = line.slice(0, separatorIndex).trim();
      const rawValue = line.slice(separatorIndex + 1).trim();

      if (rawValue.startsWith("[") && rawValue.endsWith("]")) {
        values[key] = rawValue
          .slice(1, -1)
          .split(",")
          .map((item) => item.trim().replace(/^"|"$/g, ""))
          .filter(Boolean);
      } else {
        values[key] = rawValue.replace(/^"|"$/g, "");
      }

      return values;
    },
    {}
  ) as Frontmatter;

  return {
    data: frontmatter,
    content: match[2].trim()
  };
}

function getReadingTime(content: string) {
  const words = content.replace(/\s+/g, "").length;
  const minutes = Math.max(1, Math.ceil(words / 500));

  return `${minutes} 分钟`;
}

function getPostSlugs() {
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".md"));
}

export function getAllPosts() {
  return getPostSlugs()
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContent = fs.readFileSync(fullPath, "utf8");
      const { data, content } = parseFrontmatter(fileContent);

      return {
        slug,
        ...data,
        image: imagePath(data.image as `/images/${string}`),
        ogImage: data.image,
        readingTime: getReadingTime(content),
        content
      };
    })
    .sort(
      (first, second) =>
        new Date(second.date).getTime() - new Date(first.date).getTime()
    );
}

export function getPost(slug: string) {
  return getAllPosts().find((post) => post.slug === slug);
}

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);

    if (linkMatch) {
      return (
        <a key={index} href={linkMatch[2]}>
          {linkMatch[1]}
        </a>
      );
    }

    return part;
  });
}

export function MarkdownContent({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/);

  return (
    <div className="prose-minimal">
      {blocks.map((block) => {
        if (block.startsWith("## ")) {
          return <h2 key={block}>{renderInline(block.slice(3))}</h2>;
        }

        if (block.startsWith("# ")) {
          return <h1 key={block}>{renderInline(block.slice(2))}</h1>;
        }

        if (block.startsWith("> ")) {
          return <blockquote key={block}>{renderInline(block.slice(2))}</blockquote>;
        }

        if (block.startsWith("- ")) {
          return (
            <ul key={block}>
              {block.split("\n").map((item) => (
                <li key={item}>{renderInline(item.replace(/^- /, ""))}</li>
              ))}
            </ul>
          );
        }

        return <p key={block}>{renderInline(block)}</p>;
      })}
    </div>
  );
}
