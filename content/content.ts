// ============================================================
// ALL site content lives in this one file.
// Everything here is placeholder — swap it for your own bio,
// project copy, and images before publishing.
// ============================================================
import rawDims from "./dims.json";

const dims = rawDims as unknown as Record<string, [number, number]>;

export type Pic = { src: string; w: number; h: number };
export const pic = (src: string): Pic => {
  const d = dims[src] ?? [1200, 1600];
  return { src, w: d[0], h: d[1] };
};

// ---------- site chrome (every visible string is editable here) ----------
export const site = {
  name: "Ngoc Dang",
  footer: "© Ngoc Dang 2026",
  nav: { work: "work", play: "play", inspiration: "inspiration" },
  labels: {
    projects: "Projects",
    art: "Art",
    sketchbook: "Sketchbook",
    photography: "Photography",
    experiments: "Experiments",
  },
};

// ---------- about ----------
export const about = {
  eyebrow: "MARKETER / DEVELOPER / BUILDER",
  headshot: pic("/headshot.svg"),
  // paragraph segments; segments with href render as bolded links
  bio: [
    {
      text: "Ngoc Dang is a marketer and developer. This is placeholder bio copy — replace it with your own background, skills, and story before publishing. ",
    },
    { text: "This segment shows how a linked mention renders", href: "#" },
    {
      text: ", so you can see the styling before swapping in real credits, press mentions, or collaborators.",
    },
  ] as { text: string; href?: string }[],
  socials: [
    { type: "instagram", label: "Instagram", href: "#" },
    { type: "x", label: "X", href: "#" },
    { type: "linkedin", label: "LinkedIn", href: "#" },
    { type: "email", label: "Email", href: "mailto:hello@example.com" },
  ] as { type: "instagram" | "x" | "linkedin" | "email"; label: string; href: string }[],
};

// ---------- projects (order matches the home grid) ----------
export type Project = {
  slug: string;
  title: string;
  year: string;
  tag: string;
  body: string[];
  list?: string[];
  images: Pic[];
  // case-study sections rendered after the intro — edit the writing here
  study?: { heading: string; body: string[] }[];
  links?: { label: string; href: string }[];
  // X post embedded in place of the hero image (video posts keep audio);
  // images[0] still supplies the home-card thumbnail
  tweet?: string;
};

const imgs = (slug: string, n: number) =>
  Array.from({ length: n }, (_, i) => pic(`/work/projects/${slug}/0${i + 1}.svg`));

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Project One",
    year: "2026",
    tag: "Web",
    body: [
      "Placeholder summary for Project One — describe what this project is and why it mattered.",
      "A second placeholder paragraph — add scope, tools, or outcomes here.",
    ],
    images: imgs("project-one", 3),
  },
  {
    slug: "project-two",
    title: "Project Two",
    year: "2026",
    tag: "Branding",
    body: [
      "Placeholder summary for Project Two — describe what this project is and why it mattered.",
      "A second placeholder paragraph — add scope, tools, or outcomes here.",
    ],
    study: [
      {
        heading: "Placeholder section heading one",
        body: [
          "Placeholder case-study paragraph. Use this space to walk through an early decision, a constraint, or a first draft.",
          "A second placeholder paragraph for the same section, for when a section needs more than one beat.",
        ],
      },
      {
        heading: "Placeholder section heading two",
        body: [
          "Placeholder case-study paragraph. Use this space to describe how the work evolved or what changed along the way.",
        ],
      },
      {
        heading: "Placeholder section heading three",
        body: [
          "Placeholder case-study paragraph. Use this space to close out the story — the result, what shipped, or what you'd do differently.",
        ],
      },
    ],
    // repurposed from the reference site's treehacks playing-card fan: a
    // generic fanned card deck lives here instead, see cardSetDemo below
    images: imgs("project-two", 3),
  },
  {
    slug: "project-three",
    title: "Project Three",
    year: "2026",
    tag: "App",
    body: [
      "Placeholder summary for Project Three — describe what this project is and why it mattered.",
    ],
    study: [
      {
        heading: "Placeholder section heading one",
        body: [
          "Placeholder case-study paragraph. Use this space to walk through the approach or research that shaped the work.",
        ],
      },
      {
        heading: "Placeholder section heading two",
        body: [
          "Placeholder case-study paragraph. Use this space to describe the outcome and what it enabled.",
        ],
      },
    ],
    images: imgs("project-three", 2),
  },
  {
    slug: "project-four",
    title: "Project Four",
    year: "2026",
    tag: "Marketing",
    body: [
      "Placeholder summary for Project Four — describe what this project is and why it mattered.",
      "A second placeholder paragraph — add scope, tools, or outcomes here.",
    ],
    images: imgs("project-four", 3),
    links: [{ label: "Live site", href: "#" }],
  },
  {
    slug: "project-five",
    title: "Project Five",
    year: "2026",
    tag: "Design",
    body: [
      "Placeholder summary for Project Five — describe what this project is and why it mattered.",
    ],
    list: ["Placeholder highlight one", "Placeholder highlight two", "Placeholder highlight three"],
    images: imgs("project-five", 2),
  },
  {
    slug: "project-six",
    title: "Project Six",
    year: "2026",
    tag: "Product",
    body: [
      "Placeholder summary for Project Six — describe what this project is and why it mattered.",
      "A second placeholder paragraph — add scope, tools, or outcomes here.",
    ],
    images: imgs("project-six", 3),
  },
];

// ---------- play: the non-design work (experiments, research, etc.) ----------
// detail pages stay at /work/[slug]; they list under /play and link back there
export const playProjects: Project[] = [
  {
    slug: "play-one",
    title: "Play Project One",
    year: "2026",
    tag: "experiment",
    body: ["Placeholder summary for Play Project One — describe the experiment and what it explored."],
    images: imgs("play/play-one", 1),
  },
  {
    slug: "play-two",
    title: "Play Project Two",
    year: "2026",
    tag: "research",
    body: ["Placeholder summary for Play Project Two — describe the research and what it explored."],
    images: imgs("play/play-two", 1),
  },
];

// ---------- galleries ----------
export const art: Pic[] = [
  pic("/art/art-01.svg"),
  pic("/art/art-02.svg"),
  pic("/art/art-03.svg"),
  pic("/art/art-04.svg"),
  pic("/art/art-05.svg"),
  pic("/art/art-06.svg"),
];

// Sketchbook spreads. `title` shows under each page and is fully editable here.
export type SketchPage = Pic & { title: string };
const sketch = (file: string, title: string): SketchPage => ({
  ...pic(`/work/sketchbook/${file}.svg`),
  title,
});

export const sketchbook: SketchPage[] = [
  sketch("sketch-1", "Sketch One"),
  sketch("sketch-2", "Sketch Two"),
  sketch("sketch-3", "Sketch Three"),
  sketch("sketch-4", "Sketch Four"),
  sketch("sketch-5", "Sketch Five"),
  sketch("sketch-6", "Sketch Six"),
  sketch("sketch-7", "Sketch Seven"),
];

export const photography: Pic[] = Array.from({ length: 6 }, (_, i) =>
  pic(`/photography/photo-0${i + 1}.svg`)
);

// ---------- play: category cards ----------
export type PlayCard = { title: string; href: string; note: string; thumb: string; reel?: string };
export const playSections: { label: string; cards: PlayCard[] }[] = [
  {
    label: "Visual Explorations",
    cards: [
      { title: "Sketch Series", href: "/work/art", note: "ongoing · mixed media", thumb: "/art/art-01.svg" },
      { title: "Photography", href: "/work/photography", note: "ongoing · film + digital", thumb: "/photography/photo-01.svg" },
    ],
  },
  {
    label: "Engineering",
    cards: [
      { title: "Play Project One", href: "/work/play-one", note: "2026 · experiment", thumb: "/work/play/play-one/01.svg" },
      { title: "Play Project Two", href: "/work/play-two", note: "2026 · research", thumb: "/work/play/play-two/01.svg" },
    ],
  },
  // The reference site had a third "Internet Artifacts" section here —
  // external links to the real author's own live side projects. There's
  // no generic placeholder equivalent for "links to your other sites," so
  // it's dropped rather than faked.
];

// visual art CV — rendered on /work/art
export const artCV = {
  exhibitions: [
    { year: "2025", text: "Placeholder exhibition or feature — add your own credits here" },
    { year: "2026", text: "Placeholder exhibition or feature — add your own credits here" },
  ],
  published: [
    { year: "2025", text: "Placeholder exhibition or feature — add your own credits here" },
  ],
};

// ---------- inspiration (single full-bleed image) ----------
export const inspiration = pic("/inspiration.svg");

// ---------- card-set demo (fan on the Project Two page) ----------
// Repurposed from the reference site's treehacks playing-card fan (a real
// hand-illustrated deck) — same mechanism (CardFan), generic placeholder
// artwork instead.
const card = (file: string, title: string) => ({
  ...pic(`/work/projects/project-two/cards/${file}.svg`),
  title,
});

export const cardSetDemo = {
  back: pic("/work/projects/project-two/cards/back.svg"),
  faces: [
    card("card-1", "Placeholder Card 1"),
    card("card-2", "Placeholder Card 2"),
    card("card-3", "Placeholder Card 3"),
    card("card-4", "Placeholder Card 4"),
    card("card-5", "Placeholder Card 5"),
    card("card-6", "Placeholder Card 6"),
    card("card-7", "Placeholder Card 7"),
    card("card-8", "Placeholder Card 8"),
  ],
};

// the home page grid, in project order. The reference site appended a
// special-cased "oscillonRow" card here that launched the real author's
// standalone app directly — there's no generic equivalent, so it's
// removed entirely rather than faked.
export type Row = { href: string; title: string; year: string; tag: string; thumb: Pic };
const rowOf = (p: Project): Row => ({
  href: `/work/${p.slug}`,
  title: p.title,
  year: p.year,
  tag: p.tag,
  thumb: p.images[0],
});

export const homeRows: Row[] = projects.map(rowOf);
