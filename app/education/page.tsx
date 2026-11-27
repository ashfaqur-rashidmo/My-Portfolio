import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Badge, Card, EmptyState } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Education",
  description: "University, degree, coursework and certifications of Md. Ashfaqur Rashid.",
};

export default function EducationPage() {
  return (
    <>
      <PageHero eyebrow="Education" title="Academic foundation." description="Undergraduate study in computer science at IIUC, with coursework that connects engineering fundamentals and research interests." />
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1fr_320px] lg:gap-16 lg:py-20">
        <div className="space-y-14">
          <Reveal>
            <Card className="glow-card p-7 sm:p-9">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-soft text-brand"><GraduationCap className="size-6" /></span>
              <h2 className="mt-6 font-display text-2xl font-bold tracking-tight">{education.primary.degree}</h2>
              <p className="mt-2 text-sm font-medium text-brand">{education.primary.institution}</p>
              <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground"><MapPin className="size-3.5" /> {education.primary.location} · {education.primary.period}</p>
              <p className="mt-5 text-sm leading-8 text-muted-foreground">{education.primary.details}</p>
            </Card>
          </Reveal>

          <Reveal>
            <section>
              <span className="eyebrow">Academic timeline</span>
              <h2 className="section-title mt-4 text-2xl sm:text-3xl">Education history</h2>
              <div className="mt-6">
                {education.timeline.map((item, index) => (
                  <div key={item.title} className="relative flex gap-5 pb-8 last:pb-0">
                    {index !== education.timeline.length - 1 ? <span className="absolute left-[19px] top-10 h-[calc(100%-1.5rem)] w-px bg-border" /> : null}
                    <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-brand/30 bg-brand-soft font-mono text-[11px] font-bold text-brand">0{index + 1}</span>
                    <div className="pt-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand">{item.period}</p>
                      <h3 className="mt-1 font-display text-base font-bold">{item.title}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">{item.institution}</p>
                      <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <span className="eyebrow">Coursework</span>
              <h2 className="section-title mt-4 text-2xl sm:text-3xl">Relevant subjects</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {education.coursework.map((course) => <Badge key={course}>{course}</Badge>)}
              </div>
              <p className="mt-3 text-[11px] text-muted-foreground">{education.note}</p>
            </section>
          </Reveal>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <Card className="p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold"><Award className="size-5 text-brand" /> Certifications</h2>
              {education.certifications.length > 0 ? (
                <ul className="mt-4 grid gap-2">{education.certifications.map((item) => <li key={item} className="text-sm text-muted-foreground">{item}</li>)}</ul>
              ) : (
                <div className="mt-4"><EmptyState icon={<Award className="size-5" />} title="No certifications listed" description="Add verified certifications through the admin studio." /></div>
              )}
              <Link href="/certificates" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline">View certificate gallery <ArrowRight className="size-3.5" /></Link>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="p-6">
              <BookOpen className="size-5 text-brand" />
              <h2 className="mt-4 font-display text-base font-bold">Research direction</h2>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">Medical image processing, computer vision and machine learning.</p>
              <Link href="/research" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline">Research page <ArrowRight className="size-3.5" /></Link>
            </Card>
          </Reveal>
        </aside>
      </div>
    </>
  );
}
