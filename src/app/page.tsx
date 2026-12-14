import Link from "next/link";
import { Profile } from "@/components/Profile";
import { SectionTitle } from "@/components/SectionTitle";
import { sections } from "@/content/sections";

export default function Home() {
  return (
    <>
      <Profile />
      <SectionTitle>Projects</SectionTitle>
      <div className="grid gap-5 sm:grid-cols-3">
        {sections.map((s) => (
          <Link
            key={s.code}
            href={`/${s.code}/`}
            className="block border border-line p-6 transition hover:-translate-y-0.5 hover:border-neutral-900"
          >
            <h2 className="mb-1.5 text-2xl font-medium">{s.title}</h2>
            <p className="text-muted">{s.blurb}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
