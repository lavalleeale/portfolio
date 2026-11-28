import { GetStaticProps } from "next";
import Link from "next/link";
import { Meta } from "../../components/Layout";
import { formatDate } from "../../lib/format";
import { getAllPosts } from "../../lib/posts";
import type { PostSummary } from "../../lib/posts";

export default function Blog({ posts }: { posts: PostSummary[] }) {
  return (
    <div className="mx-auto max-w-3xl pt-14">
      <Meta
        title="Blog | Alex Lavallee"
        description="Notes on my open-source work and projects."
        path="/blog"
      />
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Blog</h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">
        Notes on my open-source work and projects.
      </p>
      <ul className="mt-10 space-y-5">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`}>
              <a className="block rounded-xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
                <time className="text-sm text-zinc-500 dark:text-zinc-400">
                  {formatDate(post.date)}
                </time>
                <h2 className="mt-1 text-xl font-semibold tracking-tight">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {post.excerpt}
                </p>
              </a>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const getStaticProps: GetStaticProps<{ posts: PostSummary[] }> = async () => ({
  props: { posts: getAllPosts() },
});
