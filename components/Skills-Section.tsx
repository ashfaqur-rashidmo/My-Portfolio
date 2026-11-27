import React from 'react';
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { skillGroups } from "@/data";
import { Reveal } from './reveal';
import { SkillCard } from "@/components/portfolio/skill-card";

const SkillsSection = () => {
    return (
         <section className="section container-page">
        <SectionHeading eyebrow="Toolkit" title="Skills, organised" description="Four clear categories. No proficiency numbers are shown because none were provided." action={<Link href="/skills" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">All skills <ArrowRight className="size-4" /></Link>} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.05}>
              <SkillCard group={group} />
            </Reveal>
          ))}
        </div>
      </section>
    );
};

export default SkillsSection;