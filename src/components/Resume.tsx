import { asset } from "@/lib/asset";
import { SectionTitle } from "./SectionTitle";

const btn = "inline-block border border-neutral-900 px-4 py-2.5 text-[0.95rem] font-medium hover:opacity-85";

/** Resume viewer, 70% of the screen width on desktop (full width on phones). */
export function Resume({ file }: { file: string }) {
  const src = asset(file);
  return (
    <section
      id="resume"
      className="mt-4 w-full border-t border-line pt-12 md:relative md:left-1/2 md:w-[70vw] md:-translate-x-1/2"
    >
      <SectionTitle>Resume</SectionTitle>
      <div className="mb-5 flex flex-wrap gap-3">
        <a href={src} download className={`${btn} bg-neutral-900 text-white`}>
          Download PDF
        </a>
        <a href={src} target="_blank" rel="noopener" className={btn}>
          Open in new tab
        </a>
      </div>
      <object data={src} type="application/pdf" aria-label="Resume" className="block h-[70vh] min-h-[400px] w-full border border-line md:h-[80vh] md:min-h-[520px]">
        <div className="bg-chip p-8">
          Your browser can&apos;t show the PDF here.{" "}
          <a href={src} className="underline">
            Open the resume
          </a>{" "}
          instead.
        </div>
      </object>
    </section>
  );
}
