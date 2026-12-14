import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Profile } from "@/components/Profile";
import { ProjectRow } from "@/components/ProjectRow";
import { Resume } from "@/components/Resume";
import { SectionTitle } from "@/components/SectionTitle";
import { findSection, sections } from "@/content/sections";

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => sections.map((s) => ({ section: s.code }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const section = findSection(decodeURIComponent((await params).section));
  return { title: section ? `${section.title} Projects` : undefined };
}

export default async function SectionPage({ params }: Props) {
  const section = findSection(decodeURIComponent((await params).section));
  if (!section) notFound();

  return (
    <>
      <Profile />
      <SectionTitle>{section.title} Projects</SectionTitle>
      <div>
        {section.projects.map((p) => (
          <ProjectRow key={p.slug} sectionCode={section.code} project={p} />
        ))}
      </div>
      <Resume file={section.resume} />
    </>
  );
}
