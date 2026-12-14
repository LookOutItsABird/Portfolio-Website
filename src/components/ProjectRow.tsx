import Link from "next/link";
import type { Project } from "@/content/sections";
import { asset } from "@/lib/asset";
import { Categories } from "./Categories";

export function ProjectRow({ sectionCode, project }: { sectionCode: string; project: Project }) {
  const href = `/${sectionCode}/${project.slug}/`;
  return (
    <article className="mb-14 grid items-start gap-5 border-b border-line pb-14 last:border-b-0 md:grid-cols-[400px_1fr] md:gap-9">
      <Link href={href} aria-label={project.name} className="block">
        <img
          src={asset(project.image)}
          alt={project.name}
          className="aspect-square w-full max-w-[420px] bg-placeholder object-cover transition-opacity hover:opacity-85 md:max-w-none"
        />
      </Link>
      <div>
        <h2 className="mt-1.5 mb-2.5 text-[1.6rem] font-medium">
          <Link href={href} className="hover:underline">
            {project.name}
          </Link>
        </h2>
        <p className="mb-4">{project.summary}</p>
        <Categories items={project.categories} />
      </div>
    </article>
  );
}
