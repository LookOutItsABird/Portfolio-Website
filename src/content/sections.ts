/**
 * YOUR SECTIONS AND PROJECTS.
 *
 * - Each section's `code` is the random part of its URL; don't change it unless you want a new URL.
 * - Each section has its own `projects` list. To add a project, copy one { ... } block in that list
 *   and give it a new `slug` (the slug becomes its URL, e.g. .../<code>/my-robot/).
 * - Images and PDFs go in the `public/` folder; refer to them starting with "/",
 *   e.g. a file at public/images/robot.jpg is "/images/robot.jpg".
 */

export type Project = {
  slug: string;
  name: string;
  /** One or two sentences shown next to the picture. */
  summary: string;
  categories: string[];
  /** Cover picture: shown in the project list and at the top of the project's page. */
  image: string;
  /** Longer write-up shown on the project's own page. */
  overview: string;
  whatIDid: string;
  results: string;
  /**
   * Optional extra pictures, shown under the write-up on the project's page, uncropped.
   * Add as many as you like; `caption` is optional.
   */
  gallery?: { src: string; caption?: string }[];
};

export type Section = {
  code: string;
  title: string;
  blurb: string;
  /** Path to this section's resume in public/. */
  resume: string;
  projects: Project[];
};

export const sections: Section[] = [
  {
    code: "hq,Mz9Pd_I!Q6!p1N5T2zICsF",
    title: "Hardware",
    blurb: "Circuits, PCBs, mechanical builds, and embedded systems.",
    resume: "/resumes/hardware.pdf",
    projects: [
      {
        slug: "six-axis-robotic-arm-bartender",
        name: "Six-Axis Robotic Arm Bartender",
        summary: "It will eventually be able to make Margaritas, Mojitos, and Martinis!",
        categories: ["Spreadsheet Calculations", "Electrical Components", "Wiring Diagrams", "Enclosure Cooling", "Gearboxes", "LaTeX"],
        image: "/images/hardware/six-axis-robotic-arm-bartender/preview.jpg",
        overview: "I had previously designed a three-axis robotic arm using the standard Arduino kit, however ran into several issues. 1) Miniature Servos by themselves could only carry a few dozen grams' payload on the end-effector 2) breadboards were a fire hazard when scaling up to running seven servos at once 3) there was little practical applications for a small-scale robotic arm.",
        whatIDid: "I created the PDR-level CAD, wiring diagram, initial electronics enclosure, static and dynamic spreadsheet calculations, and LaTeX documentation.",
        results: "I learned how to create wiring diagrams using QElectrotech, wire classification systems (AWG, colorcoding), among many others!",
        gallery: [
          { src: "/images/hardware/six-axis-robotic-arm-bartender/primary-wiring-diagram.png", caption: "Primary wiring diagram" },
          { src: "/images/hardware/six-axis-robotic-arm-bartender/secondary-wiring-diagram.png", caption: "Secondary wiring diagram" },
          { src: "/images/hardware/six-axis-robotic-arm-bartender/tertiary-wiring-diagram.png", caption: "Tertiary wiring diagram" },
          { src: "/images/hardware/six-axis-robotic-arm-bartender/static-dynamic-spreadsheet-calculations.png", caption: "Static and dynamic spreadsheet calculations" },
          { src: "/images/hardware/six-axis-robotic-arm-bartender/google-sheets-intermediate-calculations.png", caption: "Intermediate calculations in Google Sheets" },
          { src: "/images/hardware/six-axis-robotic-arm-bartender/gantt-chart.png", caption: "Gantt chart" },
        ],
      },
      {
        slug: "hardware-project-2",
        name: "Hardware Project 2",
        summary: "Very brief description of this hardware project.",
        categories: ["Category 1", "Category 2"],
        image: "/images/placeholder.svg",
        overview: "What the project is, why you built it, and what it does.",
        whatIDid: "Your role, the tools and parts you used, and the hard problems you solved.",
        results: "What came out of it: numbers, demos, lessons learned.",
      },
      {
        slug: "hardware-project-3",
        name: "Hardware Project 3",
        summary: "Very brief description of this hardware project.",
        categories: ["Category 1", "Category 2"],
        image: "/images/placeholder.svg",
        overview: "What the project is, why you built it, and what it does.",
        whatIDid: "Your role, the tools and parts you used, and the hard problems you solved.",
        results: "What came out of it: numbers, demos, lessons learned.",
      },
    ],
  },
  {
    code: "MLLjt43dAbCFqjg1DlLwD@+t5",
    title: "Software",
    blurb: "Applications, tools, and code-only projects.",
    resume: "/resumes/software.pdf",
    projects: [
      {
        slug: "dubstep-gun-mod",
        name: "Dubstep Gun Mod",
        summary: "Adds the iconic weapons from the Saints Row videogame franchise as custom items to Minecraft Version 1.21.1 on Fabric.",
        categories: ["Java", "Visual Art"],
        image: "/images/software/dubstep-gun-mod/preview.png",
        overview: "The original Dubstep Gun mod by WThieves2 was released in the October 2013, however it has not been updated for nearly a decade now. I remembered seeing Popularmmos (famous Minecraft youtuber with over 10 million subscribers) showcasing it in my childhood, and thought it would be an amazing opportunity to attempt recreating the mod from scratch.",
        whatIDid: "I unsurprisingly utilized Java programming to create the mod. However, what WAS surprising was all the other tools I ended up utilizing. I used PixilArt to create the 2D GUI models, BlockBench to create the 3D handheld models, Crafting Generator by TheDestruc7ion for brainstorming crafting recipes, and Pixabay for Copyright-Free music.",
        results: "I created Dubstep Gun and its Explosive, Ultrasonic, and Automatic variants.",
        gallery: [
          { src: "/images/software/dubstep-gun-mod/dubstep_guns.png", caption: "Dubstep guns" },
          { src: "/images/software/dubstep-gun-mod/crafting_recipe.png", caption: "Crafting recipe" },
          { src: "/images/software/dubstep-gun-mod/before.png", caption: "Before" },
          { src: "/images/software/dubstep-gun-mod/after.png", caption: "After" },
        ],
      },
      {
        slug: "software-project-2",
        name: "Software Project 2",
        summary: "Very brief description of this software project.",
        categories: ["Category 1", "Category 2"],
        image: "/images/placeholder.svg",
        overview: "What the project is, why you built it, and what it does.",
        whatIDid: "Your role, the languages and tools you used, and the hard problems you solved.",
        results: "What came out of it: numbers, demos, lessons learned.",
      },
      {
        slug: "software-project-3",
        name: "Software Project 3",
        summary: "Very brief description of this software project.",
        categories: ["Category 1", "Category 2"],
        image: "/images/placeholder.svg",
        overview: "What the project is, why you built it, and what it does.",
        whatIDid: "Your role, the languages and tools you used, and the hard problems you solved.",
        results: "What came out of it: numbers, demos, lessons learned.",
      },
    ],
  },
  {
    code: "zcHJDZywm0sVhJCOjJ$TnyscA",
    title: "Combined",
    blurb: "Projects where hardware and software meet.",
    resume: "/resumes/combined.pdf",
    projects: [
      {
        slug: "combined-project-1",
        name: "Combined Project 1",
        summary: "Very brief description of this hardware + software project.",
        categories: ["Category 1", "Category 2"],
        image: "/images/placeholder.svg",
        overview: "What the project is, why you built it, and what it does.",
        whatIDid: "Your role, the parts and code you worked on, and the hard problems you solved.",
        results: "What came out of it: numbers, demos, lessons learned.",
      },
      {
        slug: "combined-project-2",
        name: "Combined Project 2",
        summary: "Very brief description of this hardware + software project.",
        categories: ["Category 1", "Category 2"],
        image: "/images/placeholder.svg",
        overview: "What the project is, why you built it, and what it does.",
        whatIDid: "Your role, the parts and code you worked on, and the hard problems you solved.",
        results: "What came out of it: numbers, demos, lessons learned.",
      },
      {
        slug: "combined-project-3",
        name: "Combined Project 3",
        summary: "Very brief description of this hardware + software project.",
        categories: ["Category 1", "Category 2"],
        image: "/images/placeholder.svg",
        overview: "What the project is, why you built it, and what it does.",
        whatIDid: "Your role, the parts and code you worked on, and the hard problems you solved.",
        results: "What came out of it: numbers, demos, lessons learned.",
      },
    ],
  },
];

export const findSection = (code: string) => sections.find((s) => s.code === code);
