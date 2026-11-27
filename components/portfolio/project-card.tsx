import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data";
import { Badge, Card } from "@/components/ui/primitives";
import { GithubIcon } from "@/components/brand-icons";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="glow-card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <Image
          src={project.cover}
          alt={`${project.title} thumbnail`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {project.isPlaceholder ? <Badge tone="warning">Sample details</Badge> : null}
          <Badge tone="brand">{project.category}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-bold tracking-tight">
          <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-brand">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.length > 0 ? (
            project.stack.slice(0, 4).map((tech) => (
              <span key={tech} className="tag">{tech}</span>
            ))
          ) : (
            <span className="text-xs text-muted-foreground">Technologies to be added</span>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-xs font-medium">
          {project.github ? (
            <a href={project.github ?? undefined} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-brand">
              <GithubIcon className="size-3.5" /> Source
            </a>
          ) : null}
          {project.live ? (
            <a href={project.live ?? undefined} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-brand">
              <ArrowUpRight className="size-3.5" /> Live demo
            </a>
          ) : null}
          <Link href={`/projects/${project.slug}`} className="ml-auto inline-flex items-center gap-1 text-brand hover:underline">
            View details <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
