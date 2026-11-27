import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface/50">
      <div className="dot-grid mask-fade-b pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-32 -top-40 size-96 rounded-full bg-brand/10 blur-3xl" />
      <span className="pointer-events-none absolute -right-6 top-1/2 hidden -translate-y-1/2 font-display text-[13rem] font-bold leading-none tracking-tighter text-foreground/[0.035] lg:block">
        AR
      </span>
      <div className="container-page relative py-14 sm:py-20">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="section-lead max-w-2xl">{description}</p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
