import type { Metadata } from "next";
import { Award, BadgeCheck, CalendarDays, ExternalLink } from "lucide-react";
import { certificates } from "@/data";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Badge, Card } from "@/components/ui/primitives";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Certificate gallery preview with editable sample records.",
};

export default function CertificatesPage() {
  return (
    <>
      <PageHero eyebrow="Credentials" title="Certificates & achievements." description="Sample records for the UI preview. Replace each one with a verified certificate before publishing." />
      <div className="container-page py-16 sm:py-20">
        <div className="flex flex-wrap gap-2"><Badge tone="warning">All {certificates.length} records below are samples</Badge></div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.04}>
              <Card className="glow-card h-full overflow-hidden">
                <div className="border-b border-border bg-muted p-3"><div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-background"><span className="absolute inset-3 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url(${item.image})` }} /></div></div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2"><Badge tone="brand">{item.category}</Badge><Badge tone="warning">Sample</Badge></div>
                  <h3 className="mt-3 font-display text-base font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.issuer}</p>
                  <div className="mt-4 grid gap-1.5 border-t border-border pt-4 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-2"><CalendarDays className="size-3.5 text-brand" /> {formatDate(item.issueDate)}</span>
                    <span className="flex items-center gap-2 font-mono"><BadgeCheck className="size-3.5 text-brand" /> {item.credentialId}</span>
                  </div>
                  <a href={item.verificationUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand hover:underline"><ExternalLink className="size-3.5" /> Sample verification URL</a>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 flex items-center gap-2 text-xs text-muted-foreground"><Award className="size-4 text-brand" /> Verified certifications can be added through the admin studio.</p>
      </div>
    </>
  );
}
