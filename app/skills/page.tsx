import type { Metadata } from "next";
import { skillGroups } from "@/data";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SkillCard } from "@/components/portfolio/skill-card";
import { Badge } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Skills",
  description: "Frontend, backend, programming languages and tools used by Md. Ashfaqur Rashid.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHero eyebrow="Toolkit" title="Skills, clearly organised." description="Four groups covering the tools and languages I work with. No proficiency indicators are shown because no levels were provided." />
      <div className="container-page py-16 sm:py-20">
        <div className="mb-8 flex flex-wrap gap-2">
          {skillGroups.map((group) => <Badge key={group.title}>{group.title} · {group.skills.length}</Badge>)}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.05}>
              <SkillCard group={group} />
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
