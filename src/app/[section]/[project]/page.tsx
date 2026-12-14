import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Categories } from "@/components/Categories";
import { findSection, sections } from "@/content/sections";
import { asset } from "@/lib/asset";

type Props = { params: Promise<{ section: string; project: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  sections.flatMap((s) => s.projects.map((p) => ({ section: s.code, project: p.slug })));

async function load(params: Props["params"]) {
  const { section: code, project: slug } = await params;
  const section = findSection(decodeURIComponent(code));
  const project = section?.projects.find((p) => p.slug === decodeURIComponent(slug));
  return section && project ? { section, project } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await load(params))?.project.name };
}

export default async function ProjectPage({ params }: Props) {
  const data = await load(params);
  if (!data) notFound();
  const { section, project } = data;

  const parts = [
    ["Overview", project.overview],
    ["What I did", project.whatIDid],
    ["Results", project.results],
  ] as const;

  return (
    <article>
      <Link href={`/${section.code}/`} className="mb-8 inline-block text-muted hover:text-neutral-900">
        ← {section.title} projects
      </Link>
      <h1 className="mb-3 text-4xl font-medium">{project.name}</h1>
      <p className="mb-4 text-lg">{project.summary}</p>
      <Categories items={project.categories} />
      <img
        src={asset(project.image)}
        alt={project.name}
        className="my-8 aspect-video w-full bg-placeholder object-cover"
      />
      {parts.map(([heading, text]) =>
        text ? (
          <section key={heading}>
            <h2 className="mt-9 mb-2 text-xl font-semibold">{heading}</h2>
            <p className="max-w-2xl">{text}</p>
          </section>
        ) : null,
      )}
    </article>
  );
}
