import Link from "next/link";
import { ArrowUpRight, GitCommitHorizontal, Sparkles } from "lucide-react";
import { profile } from "@/data";
import { GithubIcon } from "@/components/brand-icons";
import { Card } from "@/components/ui/primitives";

/** Static overview — no fabricated contribution counts. */
export function GithubOverview() {
  return (
    <Card className="relative overflow-hidden p-7 sm:p-9">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <span className="eyebrow">Coding profile</span>
          <h2 className="section-title mt-4 text-2xl sm:text-3xl">Build in public.</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
            Projects, notes and source code live on GitHub. A live activity feed can be connected
            through the GitHub API once credentials are configured.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              <GithubIcon className="size-4" /> Visit GitHub <ArrowUpRight className="size-3.5" />
            </a>
            <Link href="/projects" className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-xs font-semibold hover:border-brand/40 hover:text-brand">
              Browse projects
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-border bg-background/70 p-5">
          <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <GitCommitHorizontal className="size-5" />
          </span>
          <div>
            <p className="text-xs font-semibold">Activity feed</p>
            <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Sparkles className="size-3 text-brand" /> Connect API to show live data
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
