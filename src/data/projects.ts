export type Project = {
  id: string;
  name: string;
  category: string;
  status: string;
  description: string;
  technologies: string[];
  previewLabel: string;
  href?: string;
  isPlaceholder?: boolean;
};

/**
 * Public project list.
 * Keep this list limited to projects whose current scope and evidence have
 * been reviewed for the portfolio. Layout-test/demo entries belong in a
 * separate local fixture, not in the public gallery.
 */
export const projects: Project[] = [
  {
    id: "mora",
    name: "MORA — E-commerce Frontend Rebuild",
    category: "Frontend E-commerce Learning Project",
    status: "In Development",
    description:
      "A learning-driven React and TypeScript rebuild that connects a remote product API to validated loader data, typed components, and URL query state.",
    technologies: [
      "React",
      "TypeScript",
      "React Router",
      "Vite",
      "Tailwind CSS v4",
      "Zod",
    ],
    previewLabel: "MORA Rebuild screenshot pending",
    href: "/projects/mora",
  },
];
