import type { Metadata } from "next";
import { BookOpen, FlaskConical, Lightbulb, Microscope, Search, TestTube2 } from "lucide-react";
import { research } from "@/data";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Badge, Card, EmptyState } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Research",
  description: "Research interests in medical image processing, computer vision and machine learning.",
};

const methodIcons = [Search, TestTube2, FlaskConical, Microscope];

export default function ResearchPage() {
  return (
    <>
      <PageHero eyebrow="Research" title="Curiosity, structured." description={research.introduction} />
      <div className="container-page space-y-16 py-16 sm:py-20">
        <Reveal>
          <section>
            <span className="eyebrow">01 / Interests</span>
            <h2 className="section-title mt-4 text-2xl sm:text-3xl">Research interests</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {research.interests.map((interest, index) => (
                <Card key={interest.title} className="glow-card p-6">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand"><Lightbulb className="size-5" /></span>
                  <h3 className="mt-4 font-display text-base font-bold">{interest.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{interest.description}</p>
                  <span className="mt-4 block font-mono text-[10px] text-muted-foreground">0{index + 1}</span>
                </Card>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <span className="eyebrow">02 / Approach</span>
            <h2 className="section-title mt-4 text-2xl sm:text-3xl">Research methodology</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {research.methodology.map((item, index) => {
                const Icon = methodIcons[index];
                return (
                  <Card key={item.step} className="h-full p-6">
                    <Icon className="size-5 text-brand" />
                    <p className="mt-4 font-mono text-[10px] text-brand">{item.step}</p>
                    <h3 className="mt-1 font-display text-sm font-bold">{item.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-muted-foreground">{item.description}</p>
                  </Card>
                );
              })}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <span className="eyebrow">03 / Work in progress</span>
            <h2 className="section-title mt-4 text-2xl sm:text-3xl">Current research projects</h2>
            <div className="mt-6">
              {research.projects.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {research.projects.map((project) => (
                    <Card key={project.title} className="p-6">
                      <Badge tone="brand">{project.status}</Badge>
                      <h3 className="mt-4 font-display text-base font-bold">{project.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{project.description}</p>
                    </Card>
                  ))}
                </div>
              ) : (
                <EmptyState icon={<FlaskConical className="size-5" />} title="No current research projects listed" description={research.note} />
              )}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <span className="eyebrow">04 / Publications</span>
            <h2 className="section-title mt-4 text-2xl sm:text-3xl">Publications</h2>
            <div className="mt-6">
              {research.publications.length > 0 ? (
                <ul className="grid gap-3">
                  {research.publications.map((item) => (
                    <li key={item.title} className="rounded-2xl border border-border bg-surface/60 p-5">
                      <p className="font-semibold">{item.title}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{item.venue} · {item.year}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState icon={<BookOpen className="size-5" />} title="No publications yet" description="Published work will be listed here with its venue and date. Nothing is presented as published until it actually is." />
              )}
            </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}
