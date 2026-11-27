import type { Metadata } from "next";
import { ArrowUpRight, Clock3, Mail, MapPin } from "lucide-react";
import { profile } from "@/data";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/portfolio/contact-form";
import { Card } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Md. Ashfaqur Rashid for collaborations, roles and research discussions.",
};

export default function ContactPage() {
  const channels = [
    { label: "Email", value: profile.email, href: profile.socials.email, icon: Mail },
    { label: "LinkedIn", value: "linkedin.com/in/ashfaqur-rashid", href: profile.socials.linkedin, icon: LinkedinIcon },
    { label: "GitHub", value: "github.com/ashfaqur-rashid", href: profile.socials.github, icon: GithubIcon },
    { label: "Location", value: profile.location, icon: MapPin },
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's connect." description="Open to conversations about web development, research and higher studies. The form validates locally — no message is sent because no backend is configured." />
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1fr_340px] lg:gap-16 lg:py-20">
        <Reveal>
          <Card className="p-6 sm:p-8">
            <h2 className="font-display text-lg font-bold">Send a message</h2>
            <p className="mt-1 text-xs text-muted-foreground">Fields are validated before submission.</p>
            <div className="mt-8"><ContactForm /></div>
          </Card>
        </Reveal>
        <aside className="space-y-6">
          <Reveal delay={0.08}>
            <Card className="p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Direct channels</h2>
              <ul className="mt-4 grid gap-1">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  const content = <><span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-brand"><Icon className="size-4" /></span><span className="min-w-0"><span className="block text-[11px] text-muted-foreground">{channel.label}</span><span className="block truncate text-xs font-medium">{channel.value}</span></span></>;
                  return (
                    <li key={channel.label}>
                      {"href" in channel && channel.href ? (
                        <a href={channel.href} target={channel.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-muted">{content}<ArrowUpRight className="ml-auto size-4 text-muted-foreground" /></a>
                      ) : <div className="flex items-center gap-3 rounded-xl p-2.5">{content}</div>}
                    </li>
                  );
                })}
                <li className="px-3 py-2 text-[11px] text-muted-foreground/70" title="Add profile URLs in data/profile.ts">Replace coding profile URLs in data/profile.ts</li>
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={0.14}>
            <Card className="border-brand/20 bg-brand-soft/60 p-6">
              <Clock3 className="size-5 text-brand" />
              <p className="mt-3 text-sm font-semibold">Usually replies within a couple of days</p>
              <p className="mt-1.5 text-xs leading-6 text-muted-foreground">{profile.availability} · {profile.location}</p>
            </Card>
          </Reveal>
          <Reveal delay={0.2}>
            <Card className="p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Also find me on</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={profile.socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-xs hover:border-brand/40 hover:text-brand"><GithubIcon className="size-3.5" /> GitHub</a>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-xs hover:border-brand/40 hover:text-brand"><LinkedinIcon className="size-3.5" /> LinkedIn</a>
              </div>
            </Card>
          </Reveal>
        </aside>
      </div>
    </>
  );
}
