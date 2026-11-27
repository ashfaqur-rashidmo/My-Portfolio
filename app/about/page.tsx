import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Download,
  GraduationCap,
  Lightbulb,
  MapPin,
  Target,
} from "lucide-react";
import { education, profile } from "@/data";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Badge, Card } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "About",
  description: "Background, education, technical journey and career goals of Md. Ashfaqur Rashid.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About me" title="Direction, not just a list of skills." description={profile.introduction[0]} />
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[280px_1fr] lg:gap-16 lg:py-20">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-6">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-soft text-brand"><Compass className="size-6" /></span>
            <p className="mt-5 font-display text-lg font-bold">{profile.shortName}</p>
            <p className="mt-1 text-xs text-brand">{profile.role}</p>
            <div className="mt-5 grid gap-2 border-t border-border pt-5 text-xs text-muted-foreground">
              <span className="flex items-center gap-2"><MapPin className="size-3.5 text-brand" /> {profile.location}</span>
              <span className="flex items-center gap-2"><GraduationCap className="size-3.5 text-brand" /> IIUC · CSE</span>
            </div>
            <a href={profile.cvPath} download className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"><Download className="size-3.5" /> Download CV</a>
          </Card>
        </aside>

        <div className="min-w-0 space-y-16">
          <Reveal>
            <section>
              <span className="eyebrow">01 / Biography</span>
              <h2 className="section-title mt-4 text-2xl sm:text-3xl">The short version</h2>
              <div className="prose-block mt-5 max-w-2xl text-[15px] leading-8 text-muted-foreground">
                {profile.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <span className="eyebrow">02 / Education</span>
              <h2 className="section-title mt-4 text-2xl sm:text-3xl">Where I am studying</h2>
              <Card className="mt-5 flex flex-col gap-5 p-6 sm:flex-row">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand"><GraduationCap className="size-6" /></span>
                <div>
                  <h3 className="font-display text-lg font-bold">{education.primary.degree}</h3>
                  <p className="mt-1 text-sm font-medium text-brand">{education.primary.institution}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{education.primary.location} · {education.primary.period}</p>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{education.primary.details}</p>
                  <Link href="/education" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline">Education details <ArrowRight className="size-3.5" /></Link>
                </div>
              </Card>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <span className="eyebrow">03 / Research interests</span>
              <h2 className="section-title mt-4 text-2xl sm:text-3xl">What I want to explore</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {profile.interests.map((interest) => <Badge key={interest} tone="brand">{interest}</Badge>)}
              </div>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{profile.careerGoal}</p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <span className="eyebrow">04 / Technical journey</span>
              <h2 className="section-title mt-4 text-2xl sm:text-3xl">How I got here</h2>
              <div className="mt-6">
                {profile.journey.map((step, index) => (
                  <div key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                    {index !== profile.journey.length - 1 ? <span className="absolute left-[19px] top-10 h-[calc(100%-1.5rem)] w-px bg-border" /> : null}
                    <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-brand/30 bg-brand-soft font-mono text-[11px] font-bold text-brand">0{index + 1}</span>
                    <div className="pt-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand">{step.period}</p>
                      <h3 className="mt-1 font-display text-base font-bold">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <span className="eyebrow">05 / Working philosophy</span>
              <h2 className="section-title mt-4 text-2xl sm:text-3xl">How I like to build</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {profile.philosophy.map((item) => (
                  <Card key={item.title} className="p-5">
                    <Lightbulb className="size-5 text-brand" />
                    <h3 className="mt-4 font-display text-sm font-bold">{item.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-muted-foreground">{item.body}</p>
                  </Card>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <span className="eyebrow">06 / Career goals</span>
              <h2 className="section-title mt-4 text-2xl sm:text-3xl">Where I am heading</h2>
              <ul className="mt-5 grid gap-3">
                {profile.goals.map((goal) => (
                  <li key={goal} className="flex items-start gap-3 rounded-xl border border-border bg-surface/60 p-4 text-sm leading-6 text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" /> {goal}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-center gap-2 text-xs text-brand"><Target className="size-4" /> {profile.careerGoal}</p>
            </section>
          </Reveal>
        </div>
      </div>
    </>
  );
}
