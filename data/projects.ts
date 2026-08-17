export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  href: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Project One",
    description: "A short placeholder description of this project.",
    image: "/images/project-1.svg",
    href: "#",
    tags: ["Web"],
  },
  {
    slug: "project-two",
    title: "Project Two",
    description: "A short placeholder description of this project.",
    image: "/images/project-2.svg",
    href: "#",
    tags: ["Branding"],
  },
  {
    slug: "project-three",
    title: "Project Three",
    description: "A short placeholder description of this project.",
    image: "/images/project-3.svg",
    href: "#",
    tags: ["App"],
  },
  {
    slug: "project-four",
    title: "Project Four",
    description: "A short placeholder description of this project.",
    image: "/images/project-4.svg",
    href: "#",
    tags: ["Marketing"],
  },
  {
    slug: "project-five",
    title: "Project Five",
    description: "A short placeholder description of this project.",
    image: "/images/project-5.svg",
    href: "#",
    tags: ["Design"],
  },
  {
    slug: "project-six",
    title: "Project Six",
    description: "A short placeholder description of this project.",
    image: "/images/project-6.svg",
    href: "#",
    tags: ["Product"],
  },
];
