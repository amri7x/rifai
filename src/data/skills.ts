export type SkillGroup = {
  title: string;
  skills: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Core Web",
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
  {
    title: "Frontend Development",
    skills: ["React", "TypeScript", "Component-Based Architecture", "Vite"],
  },
  {
    title: "Styling & UI",
    skills: ["Tailwind CSS", "Semantic HTML", "Accessible UI", "Responsive Layouts"],
  },
  {
    title: "Data & Validation",
    skills: ["Forms", "Client-Side Validation", "JSON", "Browser APIs", "zod"],
  },
  {
    title: "Development Tools",
    skills: ["Git", "GitHub", "npm", "VS Code"],
  },
  {
    title: "AI-Assisted Development",
    skills: ["Documentation Research", "Code Review", "Debugging Support", "Learning Assistance"],
  },
];
