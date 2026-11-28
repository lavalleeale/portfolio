import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { Meta } from "../../components/Layout";
import { formatDate } from "../../lib/format";
import { getPost, getPostSlugs } from "../../lib/posts";
import type { Post } from "../../lib/posts";

export default function BlogPost({ post }: { post: Post }) {
  return (
    <article className="mx-auto max-w-3xl pt-14">
      <Meta
        title={`${post.title} | Alex Lavallee`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
      />
      <Link href="/blog">
        <a className="text-sm font-medium text-indigo-700 underline-offset-4 hover:underline dark:text-indigo-300">
          ← All posts
        </a>
      </Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
        {post.title}
      </h1>
      <time className="mt-2 block text-sm text-zinc-500 dark:text-zinc-400">
        {formatDate(post.date)}
      </time>
      <div
        className="prose prose-zinc mt-8 max-w-none dark:prose-invert prose-a:text-indigo-700 dark:prose-a:text-indigo-300 prose-headings:tracking-tight"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}

export const getStaticProps: GetStaticProps<{ post: Post }> = async ({ params }) => ({
  props: { post: getPost(params?.slug as string) },
});

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getPostSlugs().map((slug) => ({ params: { slug } })),
  fallback: false,
});
