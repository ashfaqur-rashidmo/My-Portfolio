import React from 'react';
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";
import { research } from "@/data";
import { Reveal } from './reveal';
import { Card } from "@/components/ui/primitives";

const ResearchSection = () => {
    return (
       <section className="section border-y border-border bg-surface/40">
        <div className="container-page">
          <SectionHeading eyebrow="Research" title="Where my curiosity points" description="Research directions I am exploring alongside software development." action={<Link href="/research" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">Research page <ArrowRight className="size-4" /></Link>} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {research.interests.map((interest, index) => (
              <Reveal key={interest.title} delay={index * 0.05}>
                <Card className="glow-card h-full p-6">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand"><Cpu className="size-5" /></span>
                  <h3 className="mt-5 font-display text-sm font-bold">{interest.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-muted-foreground">{interest.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
};

export default ResearchSection;