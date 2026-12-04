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

export const projects: Project[] = [
  {
    id: "mora",
    name: "MORA",
    category: "Frontend E-commerce Application",
    status: "In Development",
    description:
      "A frontend e-commerce application built with React and TypeScript. Includes catalogue data loading, response validation, filtering, sorting, and product browsing.",
    technologies: [
      "React",
      "TypeScript",
      "React Router",
      "Tailwind CSS",
      "Zod",
    ],
    previewLabel: "MORA Product Catalogue",
    href: "/projects/mora",
  },
  {
    id: "jimpitan-rt2",
    name: "Jimpitan RT2",
    category: "Community Finance Application",
    status: "In Development",
    description:
      "A community finance application for recording neighborhood contributions and supporting transparent financial administration.",
    technologies: ["React", "TypeScript", "Firebase"],
    previewLabel: "Jimpitan RT2 Dashboard",
    isPlaceholder: true,
  },
  {
    id: "dummy-project-03",
    name: "Dummy Project 03",
    category: "Dashboard Interface",
    status: "Demo Content",
    description:
      "Sample dashboard content used to test consistent card dimensions, longer descriptions, and responsive grid behavior.",
    technologies: ["React", "TypeScript", "Dashboard UI"],
    previewLabel: "Dashboard Preview",
    isPlaceholder: true,
  },
  {
    id: "dummy-project-04",
    name: "Dummy Project 04",
    category: "Task Management Application",
    status: "Demo Content",
    description:
      "Sample task management content used to test technology labels and card alignment across multiple rows.",
    technologies: ["React", "TypeScript", "CSS"],
    previewLabel: "Task Manager Preview",
    isPlaceholder: true,
  },
  {
    id: "dummy-project-05",
    name: "Dummy Project 05",
    category: "Product Landing Page",
    status: "Demo Content",
    description:
      "Sample landing page content with a longer project title and description to validate text wrapping.",
    technologies: ["Vite", "TypeScript", "Tailwind CSS"],
    previewLabel: "Landing Page Preview",
    isPlaceholder: true,
  },
  {
    id: "dummy-project-06",
    name: "Dummy Project 06",
    category: "Web Application",
    status: "Demo Content",
    description:
      "An additional sample project to review how the project gallery behaves as the number of cards grows.",
    technologies: ["React", "API", "Responsive UI"],
    previewLabel: "Web App Preview",
    isPlaceholder: true,
  },
];
