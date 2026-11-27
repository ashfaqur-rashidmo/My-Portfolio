import { certificates } from "./certificates";
import { projects } from "./projects";
import { research } from "./research";
import { skillGroups } from "./skills";

export * from "./types";
export { certificates, certificateCategories } from "./certificates";
export { education } from "./education";
export { profile } from "./profile";
export { projects } from "./projects";
export { research } from "./research";
export { skillGroups } from "./skills";

export const featuredProjects = projects.filter((project) => project.featured);

export const recentCertificates = [...certificates]
  .sort((a, b) => b.issueDate.localeCompare(a.issueDate))
  .slice(0, 3);

export const allTechnologies = Array.from(
  new Set([
    ...skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
    ...projects.flatMap((project) => project.stack),
  ])
).sort((a, b) => a.localeCompare(b));

/** Counts come from records — never hard-coded. */
export const siteStats = [
  { label: "Projects", value: projects.length, hint: "showcase entries" },
  { label: "Skill areas", value: skillGroups.length, hint: "organised groups" },
  { label: "Technologies", value: allTechnologies.length, hint: "tools & languages" },
  { label: "Publications", value: research.publications.length, hint: "none yet" },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
