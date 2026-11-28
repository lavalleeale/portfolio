import { Project } from "../data/site";

const StarIcon = () => (
  <svg
    viewBox="0 0 16 16"
    width="14"
    height="14"
    aria-hidden="true"
    fill="currentColor"
  >
    <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
  </svg>
);

export default function ProjectCard({ project }: { project: Project }) {
  const repoUrl =
    project.href ?? `https://github.com/lavalleeale/${project.repo}`;
  const linkClass =
    "font-medium text-indigo-700 underline-offset-4 hover:underline dark:text-indigo-300";
  return (
    <article
      id={project.repo}
      className="flex flex-col rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {project.name}
        </h3>
        {project.stars ? (
          <span
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            title={`${project.stars} GitHub stars`}
          >
            <StarIcon />
            {project.stars}
            <span className="sr-only"> GitHub stars</span>
          </span>
        ) : null}
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {project.summary}
      </p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200"
          >
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-zinc-100 pt-3 text-sm dark:border-zinc-800">
        <a className={linkClass} href={repoUrl} rel="noreferrer">
          {project.href ? "Source" : "GitHub"}
          <span className="sr-only"> for {project.name}</span> →
        </a>
        {project.live ? (
          <a className={linkClass} href={project.live.href} rel="noreferrer">
            {project.live.label}
            <span className="sr-only"> for {project.name}</span> →
          </a>
        ) : null}
      </div>
    </article>
  );
}
