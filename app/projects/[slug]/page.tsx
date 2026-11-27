import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, ShieldCheck, Wrench } from "lucide-react";
import { getProject, projects } from "@/data";
import { Reveal } from "@/components/reveal";
import { Badge, Card, EmptyState } from "@/components/ui/primitives";
import { GithubIcon } from "@/components/brand-icons";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.tagline } : { title: "Project not found" };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex((item) => item.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-surface/50">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="container-page relative py-12 sm:py-16">
          <Link href="/projects" className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-brand"><ArrowLeft className="size-3.5" /> All projects</Link>
          <div className="mt-8 flex flex-wrap gap-2">
            <Badge tone="brand">{project.category}</Badge>
            <Badge>{project.status}</Badge>
            {project.isPlaceholder ? <Badge tone="warning">Sample details</Badge> : null}
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">{project.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.live ? <a href={project.live} target="_blank" rel="noreferrer" className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground">Live demo</a> : null}
            {project.github ? <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold"><GithubIcon className="size-4" /> Source code</a> : null}
            {!project.live && !project.github ? <Badge tone="warning">Links to be added by the owner</Badge> : null}
          </div>
        </div>
      </section>

      <div className="container-page py-14 sm:py-20">
        <Reveal><div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-muted"><Image src={project.cover} alt={`${project.title} thumbnail`} fill priority className="object-cover" sizes="(max-width: 1200px) 100vw, 1100px" /></div></Reveal>
        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_300px]">
          <div className="min-w-0 space-y-14">
            <Reveal><section><span className="eyebrow">Overview</span><h2 className="section-title mt-4 text-2xl">Project overview</h2><p className="mt-5 max-w-2xl text-[15px] leading-8 text-muted-foreground">{project.description}</p></section></Reveal>
            <Reveal><section><span className="eyebrow">Problem &amp; solution</span><h2 className="section-title mt-4 text-2xl">Problem statement &amp; solution</h2><div className="mt-5 grid gap-4 sm:grid-cols-2"><Card className="p-6"><Lightbulb className="size-5 text-brand" /><h3 className="mt-4 text-sm font-bold">Problem</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">Add the problem this project addresses.</p></Card><Card className="p-6"><ShieldCheck className="size-5 text-brand" /><h3 className="mt-4 text-sm font-bold">Solution</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">Add the approach taken and the result.</p></Card></div></section></Reveal>
            <Reveal><section><span className="eyebrow">Features</span><h2 className="section-title mt-4 text-2xl">Key features</h2><div className="mt-5">{project.features.length > 0 ? <ul className="grid gap-3 sm:grid-cols-2">{project.features.map((feature) => <li key={feature} className="flex items-start gap-3 rounded-xl border border-border p-4 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />{feature}</li>)}</ul> : <EmptyState icon={<CheckCircle2 className="size-5" />} title="Features not added yet" description="Verified features will be listed here when supplied." />}</div></section></Reveal>
            <Reveal><section><span className="eyebrow">Engineering</span><h2 className="section-title mt-4 text-2xl">Challenges &amp; solutions</h2><div className="mt-5">{project.challenges.length > 0 ? <div className="grid gap-4">{project.challenges.map((item) => <Card key={item.challenge} className="p-6"><p className="text-xs font-semibold text-muted-foreground">Challenge</p><p className="mt-1 text-sm">{item.challenge}</p><p className="mt-4 text-xs font-semibold text-muted-foreground">Solution</p><p className="mt-1 text-sm">{item.solution}</p></Card>)}</div> : <EmptyState icon={<Wrench className="size-5" />} title="No challenges documented yet" description="Add real challenges and how they were solved." />}</div></section></Reveal>
            <Reveal><section><span className="eyebrow">Visuals</span><h2 className="section-title mt-4 text-2xl">Screenshots</h2><div className="mt-5">{project.screenshots.length > 0 ? <div className="grid gap-4 sm:grid-cols-2">{project.screenshots.map((shot, i) => <div key={shot} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted"><Image src={shot} alt={`${project.title} screenshot ${i + 1}`} fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" /></div>)}</div> : <EmptyState icon={<Wrench className="size-5" />} title="No screenshots yet" description="Add verified screenshots to this project record." />}</div></section></Reveal>
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Project details</h3>
              <dl className="mt-5 grid gap-4 text-sm"><div><dt className="text-xs text-muted-foreground">Role</dt><dd className="mt-1 font-medium">{project.role}</dd></div><div><dt className="text-xs text-muted-foreground">Status</dt><dd className="mt-1 font-medium">{project.status}</dd></div><div><dt className="text-xs text-muted-foreground">Year</dt><dd className="mt-1 font-medium">{project.year}</dd></div></dl>
              <div className="mt-6 border-t border-border pt-5"><h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Technology stack</h3><div className="mt-3 flex flex-wrap gap-1.5">{project.stack.length > 0 ? project.stack.map((tech) => <span key={tech} className="tag">{tech}</span>) : <span className="text-xs text-muted-foreground">To be added</span>}</div></div>
            </Card>
          </aside>
        </div>
        <Link href={`/projects/${next.slug}`} className="mt-16 flex items-center justify-between rounded-3xl border border-border bg-surface/60 p-8 hover:border-brand/40"><span><span className="block text-xs text-muted-foreground">Next project</span><span className="mt-1 block font-display text-xl font-bold">{next.title}</span></span><ArrowRight className="size-6 text-brand" /></Link>
      </div>
    </>
  );
}
