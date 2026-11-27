import React from 'react';
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";
import { ArrowRight  } from "lucide-react";
import { featuredProjects } from "@/data";
import { Reveal } from './reveal';
import { ProjectCard } from "@/components/portfolio/project-card";


const ProjectSection = () => {
    return (
       <section className="section border-y border-border bg-surface/40">
        <div className="container-page">
          <SectionHeading
            eyebrow="Selected work"
            title="Featured projects"
            description="Editable project records. Details are placeholders until the real information is added."
            action={<Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">All projects <ArrowRight className="size-4" /></Link>}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
};

export default ProjectSection;