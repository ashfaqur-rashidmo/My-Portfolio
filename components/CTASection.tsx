import React from 'react';
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { profile } from "@/data";
import { Reveal } from './reveal';

const CTASection = () => {
    return (
        <section className="container-page pb-20 sm:pb-28">
        <Reveal>
          <div className="sheen relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1530] via-brand to-violet-700 px-6 py-16 text-center shadow-xl shadow-brand/15 sm:px-12">
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-20" />
            <div className="relative">
              <Sparkles className="mx-auto size-6 text-white/80" />
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Let&apos;s build something worthwhile.</h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/80">Open to conversations about web development, research and higher studies.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#1e2a5a]">Contact me <ArrowUpRight className="size-4" /></Link>
                <a href={profile.cvPath} download className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Download CV</a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    );
};

export default CTASection;