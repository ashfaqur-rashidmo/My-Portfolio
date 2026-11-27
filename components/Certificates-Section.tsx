import React from 'react';
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { recentCertificates } from "@/data";
import { Card, Badge, EmptyState } from "@/components/ui/primitives";  
import { Award } from "lucide-react";
import { formatDate } from "@/lib/format";

const CertificatesSection = () => {
    return (
        <section className="container-page pb-16 sm:pb-20">
        <SectionHeading eyebrow="Credentials" title="Recent certificates" description="Sample records for the UI preview — replace with verified certifications." action={<Link href="/certificates" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">View all <ArrowRight className="size-4" /></Link>} />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {recentCertificates.length > 0 ? recentCertificates.map((item) => (
            <Card key={item.id} className="p-5">
              <Badge tone="warning">Sample record</Badge>
              <h3 className="mt-3 font-display text-sm font-bold">{item.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{item.issuer}</p>
              <p className="mt-3 font-mono text-[10px] text-muted-foreground">Issued {formatDate(item.issueDate)}</p>
            </Card>
          )) : <EmptyState icon={<Award className="size-5" />} title="No certificates yet" description="Add verified certificates through the admin studio." />}
        </div>
      </section>
    );
};

export default CertificatesSection;