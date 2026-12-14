/**
 * YOUR SECTIONS AND PROJECTS.
 *
 * - Each section's `code` is the random part of its URL; don't change it unless you want a new URL.
 * - To add a project, copy one { ... } block in a `projects` list and give it a new `slug`
 *   (the slug becomes its URL, e.g. .../<code>/my-robot/).
 * - Images and PDFs go in the `public/` folder; refer to them starting with "/",
 *   e.g. a file at public/images/robot.jpg is "/images/robot.jpg".
 */

export type Project = {
  slug: string;
  name: string;
  /** One or two sentences shown next to the picture. */
  summary: string;
  categories: string[];
  image: string;
  /** Longer write-up shown on the project's own page. */
  overview: string;
  whatIDid: string;
  results: string;
};

export type Section = {
  code: string;
  title: string;
  blurb: string;
  /** Path to this section's resume in public/. */
  resume: string;
  projects: Project[];
};

const placeholderProjects = (): Project[] =>
  [1, 2, 3].map((n) => ({
    slug: `project-${n}`,
    name: `Project Name ${n}`,
    summary: "Very Brief Description. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    categories: ["Category 1", "Category 2", "Category 3"],
    image: "/images/placeholder.svg",
    overview:
      "What the project is, why you built it, and what it does. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ac lorem at odio dictum semper.",
    whatIDid:
      "Your role, the tools and parts you used, and the hard problems you solved. Nulla fermentum consequat nulla, a commodo justo elementum vitae.",
    results: "What came out of it: numbers, demos, lessons learned. Sed sodales auctor nisl cursus sagittis.",
  }));

export const sections: Section[] = [
  {
    code: "hq,Mz9Pd_I!Q6!p1N5T2zICsF",
    title: "Hardware",
    blurb: "Circuits, PCBs, mechanical builds, and embedded systems.",
    resume: "/resumes/hardware.pdf",
    projects: placeholderProjects(), // replace with your own list of { slug, name, ... } blocks
  },
  {
    code: "MLLjt43dAbCFqjg1DlLwD@+t5",
    title: "Software",
    blurb: "Applications, tools, and code-only projects.",
    resume: "/resumes/software.pdf",
    projects: placeholderProjects(),
  },
  {
    code: "zcHJDZywm0sVhJCOjJ$TnyscA",
    title: "Combined",
    blurb: "Projects where hardware and software meet.",
    resume: "/resumes/combined.pdf",
    projects: placeholderProjects(),
  },
];

export const findSection = (code: string) => sections.find((s) => s.code === code);
