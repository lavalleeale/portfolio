import Link from "next/link";
import { Meta } from "../components/Layout";

export default function NotFound() {
  return (
    <div className="py-32 text-center">
      <Meta title="Page not found | Alex Lavallee" />
      <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">
        That page doesn&apos;t exist.
      </p>
      <Link href="/">
        <a className="mt-6 inline-block font-medium text-indigo-700 underline underline-offset-4 dark:text-indigo-300">
          Back to home
        </a>
      </Link>
    </div>
  );
}
