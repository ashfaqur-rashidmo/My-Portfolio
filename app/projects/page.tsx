import type { Metadata } from "next";
import { Layers3 } from "lucide-react";
import { projects, siteStats } from "@/data";
import { PageHero } from "@/components/page-hero";
import { ProjectsGrid } from "@/components/portfolio/projects-grid";
import { Card } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Projects",
  description: "Project showcase of Md. Ashfaqur Rashid: FITLOG, HireLoop, Equipment Rental Platform, Bazar Dor and CampusLoop.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Projects" title="Work in progress, shown honestly." description="A showcase of project titles provided by the owner. Features, stacks, screenshots and links are editable placeholders until verified details are added." />
      <div className="container-page py-14 sm:py-20">
        <ProjectsGrid projects={projects} />
        <Card className="mt-14 flex items-start gap-4 p-6">
          <Layers3 className="size-5 shrink-0 text-brand" />
          <div>
            <h2 className="font-display text-base font-bold">About these records</h2>
            <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
              {siteStats[0].value} project entries are currently on file. Open a detail page to see
              which sections still need real content. Nothing here claims completed work that has
              not been verified.
            </p>
          </div>
        </Card>
      </div>
    </>
  );
}
