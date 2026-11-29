import Head from "next/head";
import Link from "next/link";
import { ReactNode } from "react";
import { site } from "../data/site";

const nav = [
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-indigo-600 focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <Link
            href="/"
            className="whitespace-nowrap text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            {site.name}
          </Link>
          <nav
            aria-label="Main"
            className="flex items-center gap-1 text-sm sm:gap-2"
          >
            {nav.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                className="rounded-md px-2 py-1.5 sm:px-2.5 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-5">
        {children}
      </main>
      <footer className="mt-24 border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-sm text-zinc-600 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}
          </p>
          <div className="flex gap-5">
            <a
              className="hover:text-zinc-900 dark:hover:text-zinc-50"
              href={site.github}
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="hover:text-zinc-900 dark:hover:text-zinc-50"
              href={site.linkedin}
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="hover:text-zinc-900 dark:hover:text-zinc-50"
              href={site.x}
              rel="noreferrer"
            >
              X
            </a>
            <a
              className="hover:text-zinc-900 dark:hover:text-zinc-50"
              href={`mailto:${site.email}`}
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Meta({
  title = site.title,
  description = site.description,
  path = "/",
  type = "website",
}: {
  title?: string;
  description?: string;
  path?: string;
  type?: "website" | "article";
}) {
  const url = `${site.url}${path === "/" ? "" : path}`;
  const image = `${site.url}/og.png`;
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content={site.xHandle} />
    </Head>
  );
}
