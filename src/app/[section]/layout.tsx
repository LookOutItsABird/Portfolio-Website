import { profile } from "@/content/profile";

/** Page frame and footer for the section pages and their project pages (not the blank home page). */
export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="mx-auto max-w-[900px] px-6 pt-12 pb-16">{children}</main>
      <footer className="border-t border-line px-4 py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
