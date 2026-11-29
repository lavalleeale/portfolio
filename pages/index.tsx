import { GetStaticProps } from "next";
import Link from "next/link";
import { Meta } from "../components/Layout";
import ProjectCard from "../components/ProjectCard";
import { Project, projects, site, skills } from "../data/site";
import { withStars } from "../lib/github";

const buttonBase =
  "inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors";

export default function Home({ projects }: { projects: Project[] }) {
  return (
    <>
      <Meta />

      <section className="pb-16 pt-16 sm:pb-20 sm:pt-24">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl">
          {site.name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-xl">
          {site.pitch} Open to internships and SWE roles.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={site.github}
            rel="noreferrer"
            className={`${buttonBase} bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300`}
          >
            GitHub
          </a>
          <a
            href={site.linkedin}
            rel="noreferrer"
            className={`${buttonBase} border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800`}
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${site.email}`}
            className={`${buttonBase} border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800`}
          >
            Email me
          </a>
        </div>
      </section>

      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="py-8"
      >
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2
              id="projects-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Projects
            </h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              A selection of things I&apos;ve built, from mobile apps to smart
              contracts to systems tools.
            </p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.repo} project={project} />
          ))}
        </div>
        <p className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
          There&apos;s more on{" "}
          <a
            className="font-medium text-indigo-700 underline underline-offset-4 dark:text-indigo-300"
            href={`${site.github}?tab=repositories`}
            rel="noreferrer"
          >
            my GitHub
          </a>
          .
        </p>
      </section>

      <section id="about" aria-labelledby="about-heading" className="py-16">
        <h2
          id="about-heading"
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          About
        </h2>
        <div className="mt-6 grid gap-10 lg:grid-cols-5">
          <div className="space-y-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300 lg:col-span-3">
            <p>
              I&apos;m a CS and math dual major at Rensselaer Polytechnic
              Institute (RPI). I contribute to{" "}
              <a
                className="font-medium text-indigo-700 underline underline-offset-4 dark:text-indigo-300"
                href="https://github.com/Submitty/Submitty"
                rel="noreferrer"
              >
                Submitty
              </a>
              , the open-source grading platform used by many universities,
              where I work on the TA grading interface and on larger
              architectural improvements.{" "}
              <Link
                href="/blog/submitty"
                className="font-medium text-indigo-700 underline underline-offset-4 dark:text-indigo-300"
              >
                Read about my first year with it
              </Link>
              .
            </p>
            <p>
              Outside of class I build things I find interesting: an iOS client
              for Lemmy, zero-knowledge smart contracts, networking tools in Go,
              and NixOS setups. I&apos;m especially interested in AI,
              cryptography, and systems.
            </p>
            <p>
              I&apos;m looking for internships and software engineering roles.
              If you&apos;re hiring, I&apos;d love to hear from you.
            </p>
          </div>
          <dl className="space-y-5 lg:col-span-2">
            {skills.map((group) => (
              <div key={group.group}>
                <dt className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {group.group}
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900 sm:p-10"
      >
        <h2
          id="contact-heading"
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Let&apos;s talk
        </h2>
        <p className="mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">
          I&apos;m looking for internships and SWE roles. The best way to reach
          me is by email, and my DMs on X are open too.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className={`${buttonBase} bg-indigo-600 text-white hover:bg-indigo-700`}
          >
            {site.email}
          </a>
          <a
            href={site.linkedin}
            rel="noreferrer"
            className={`${buttonBase} border border-zinc-300 text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800`}
          >
            LinkedIn
          </a>
          <a
            href={site.x}
            rel="noreferrer"
            className={`${buttonBase} border border-zinc-300 text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800`}
          >
            DM on X
          </a>
        </div>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps<{
  projects: Project[];
}> = async () => ({
  props: { projects: await withStars(projects) },
});
