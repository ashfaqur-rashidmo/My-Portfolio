import React from 'react';
import { Card, Badge} from "@/components/ui/primitives";
import { Reveal } from "@/components/reveal";
import Link from "next/link";
import {  ArrowRight } from "lucide-react";
import { profile } from "@/data";

const AboutSection = () => {
    return (
         <section className="section container-page">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="eyebrow">About preview</span>
            <h2 className="section-title mt-4 text-2xl sm:text-3xl">Computer science, code, and curiosity.</h2>
            <p className="section-lead">{profile.introduction[0]}</p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
              More about me <ArrowRight className="size-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="glow-card p-7 sm:p-9">
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => <Badge key={interest} tone="brand">{interest}</Badge>)}
              </div>
              <p className="mt-6 font-display text-lg font-semibold leading-8">{profile.careerGoal}</p>
              <div className="mt-6 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
                <div><p className="text-[11px] text-muted-foreground">Degree</p><p className="mt-1 text-sm font-medium">{profile.degree}</p></div>
                <div><p className="text-[11px] text-muted-foreground">University</p><p className="mt-1 text-sm font-medium">{profile.university}</p></div>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>
    );
};

export default AboutSection;