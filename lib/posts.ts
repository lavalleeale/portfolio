import fs from "fs";
import matter from "gray-matter";
import { join } from "path";
import showdown from "showdown";

const postsDirectory = join(process.cwd(), "_posts");
const converter = new showdown.Converter();

export type PostSummary = {
  title: string;
  slug: string;
  date: number;
  excerpt: string;
};

export type Post = PostSummary & { content: string };

export function getPostSlugs(): string[] {
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

function toExcerpt(markdown: string, length = 200): string {
  const text = markdown
    .replace(/^#+\s.*$/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`>#-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= length) return text;
  return `${text.slice(0, length).replace(/\s+\S*$/, "")}…`;
}

export function getPost(slug: string): Post {
  const raw = fs.readFileSync(join(postsDirectory, `${slug}.md`), "utf8");
  const { data, content } = matter(raw);
  return {
    title: data.title,
    date: new Date(data.date).getTime(),
    slug,
    excerpt: toExcerpt(content),
    content: converter.makeHtml(content),
  };
}

export function getAllPosts(): PostSummary[] {
  return getPostSlugs()
    .map((slug) => {
      const post: Partial<Post> = getPost(slug);
      delete post.content;
      return post as PostSummary;
    })
    .sort((a, b) => b.date - a.date);
}
