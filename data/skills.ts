import type { SkillGroup } from "./types";

/** Skill names are fixed by the owner. No proficiency values are provided, so none are shown. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Interfaces, layout and interaction.",
    icon: "frontend",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend",
    description: "Servers, APIs and data.",
    icon: "backend",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "MongoDB" },
    ],
  },
  {
    title: "Programming",
    description: "Languages and algorithmic thinking.",
    icon: "programming",
    skills: [{ name: "C" }, { name: "C++" }, { name: "Python" }],
  },
  {
    title: "Tools",
    description: "The everyday development workflow.",
    icon: "tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Postman" },
    ],
  },
];
