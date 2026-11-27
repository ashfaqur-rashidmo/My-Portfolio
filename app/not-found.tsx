import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-6 text-center">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
          <Compass className="size-7" />
        </span>
        <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-brand">
          404 — Page not found
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          This page wandered off.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted-foreground">
          The link may be outdated, or the page has moved. Let&apos;s get you back to something
          useful.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          <ArrowLeft className="size-4" /> Back to home
        </Link>
      </div>
    </main>
  );
}
