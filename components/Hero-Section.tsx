"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";

import { LinkedinIcon } from "@/components/brand-icons";
import { CodingLinks } from "@/components/coding-links";
import { Reveal } from "@/components/reveal";
import { profile } from "@/data";

// GitHub is already in the coding rail, so this panel only covers direct contact.
const socials = [
  { label: "LinkedIn", href: profile.socials.linkedin, icon: LinkedinIcon },
  { label: "Email", href: profile.socials.email, icon: Mail },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="dot-grid mask-fade-b pointer-events-none absolute inset-0 opacity-70" />
      {/* <div className="pointer-events-none absolute -right-52 -top-64 size-155 rounded-full bg-brand/15 blur-[120px]" /> */}
      {/* <div className="pointer-events-none absolute -bottom-72 left-1/4 size-[480px] rounded-full bg-teal-400/10 blur-[120px]" /> */}

      <div className="container-page relative grid min-h-[calc(100svh-5rem)] items-center gap-8 py-8 sm:py-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10 lg:py-6">
        <Reveal>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-emerald-500 pulse-ring" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Available for opportunities
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
              <MapPin className="size-3 text-brand" /> Chattogram, BD
            </span>
          </div>

          <p className="mt-12 font-display text-[11px] font-semibold uppercase tracking-[0.42em] text-muted-foreground sm:text-xs">
            Hello, I&apos;m
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.75rem,6.2vw,4.6rem)] font-bold leading-[0.96] tracking-[-0.045em]">
            <span className="gradient-text block">MD. ASHFAQUR</span>
            <span className="gradient-text block">RASHID</span>
          </h1>

          <div className="mt-7 flex items-center gap-3">
            <span className="h-1 w-12 shrink-0 rounded-full bg-brand" />
            <p className="font-display text-lg font-medium text-foreground sm:text-xl">
              {profile.role}
            </p>
          </div>

          <p className="mt-5 max-w-xl text-[15px] leading-8 text-muted-foreground">
            {profile.heroDescription}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-brand/20 transition hover:-translate-y-0.5 hover:opacity-90"
            >
              View Projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
            >
              <Download className="size-4" /> Download CV
            </a>
          </div>

          {/* Unified social panel — consistent chips, no cramped icon row */}
          <div className="mt-10 border-t border-border pt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Find me on
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {socials.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/60 px-3 py-2 text-xs font-medium text-muted-foreground transition-all hover:border-brand/40 hover:text-brand"
                  >
                    <Icon className="size-4" /> {item.label}
                  </a>
                );
              })}
            </div>

            {/* Coding profiles stay horizontal on smaller screens */}
            <div className="mt-5 lg:hidden">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Coding profiles
              </p>
              <CodingLinks orientation="horizontal" className="mt-3" />
            </div>
          </div>
        </Reveal>



{/* Portrait composition */}
<Reveal
  delay={0.12}
  className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[430px]"
>
  <div className="relative overflow-hidden rounded-tr-[94px] rounded-[10px] bg-card shadow-[0_30px_70px_-30px_rgba(79,70,229,0.30)]">
    <div className="relative aspect-4/4">
      <Image
        src="/images/ASHFAQ.png"
        alt="Md. Ashfaqur Rashid"
        fill
        priority
        className="object-cover object-center"
        sizes="(max-width: 1024px) 90vw, 430px"
      />

      {/* Bottom gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1020]/85 via-[#0b1020]/5 to-transparent" />

      {/* Professional title
      <div className="absolute inset-x-0 bottom-0 px-5 pb-5 text-center">
        <p className="font-display text-sm font-semibold tracking-wide text-white sm:text-base">
          Full-Stack Web Developer
        </p>
      </div> */}
    </div>
  </div>
</Reveal>



      </div>

      {/* Desktop coding rail on the left edge only */}
      <CodingLinks
        orientation="vertical"
        className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 lg:flex"
      />
    </section>
  );
};

export default HeroSection;