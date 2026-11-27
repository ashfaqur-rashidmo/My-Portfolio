"use client";

import { useState } from "react";
import type { Project } from "@/data";
import { ProjectCard } from "./project-card";

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState("All");
  const categories = Array.from(new Set(projects.map((project) => project.category)));
  const visible = category === "All" ? projects : projects.filter((project) => project.category === category);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {(["All", ...categories] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${category === item ? "border-brand bg-brand text-primary-foreground" : "border-border bg-background text-muted-foreground hover:border-brand/40 hover:text-brand"}`}
          >
            {item}
          </button>
        ))}
        <span className="ml-auto text-xs text-muted-foreground">{visible.length} shown</span>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </>
  );
}
