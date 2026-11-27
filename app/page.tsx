import HeroSection from "@/components/Hero-Section";
import AboutSection from "@/components/About-Section";
import ProjectSection from "@/components/Project-Section";
import SkillsSection from "@/components/Skills-Section";
import ResearchSection from "@/components/Research-Section";
import CodingProfile from "@/components/Coding-Profile";
import CertificatesSection from "@/components/Certificates-Section";
import CTASection from "@/components/CTASection";


export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* <section className="border-y border-border bg-surface/50">
        <div className="container-page grid grid-cols-2 md:grid-cols-4">
          {siteStats.map((stat, index) => {
            const Icon = statIcons[index];
            return (
              <div key={stat.label} className="border-b border-r border-border px-5 py-9 last:border-r-0 even:border-r-0 md:border-b-0 md:even:border-r md:last:border-r-0 md:px-7 md:py-10">
                <span className="flex size-8 items-center justify-center rounded-lg bg-brand-soft text-brand"><Icon className="size-4" /></span>
                <p className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">{String(stat.value).padStart(2, "0")}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">{stat.label}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{stat.hint}</p>
              </div>
            );
          })}
        </div>
      </section> */}

      {/* About preview */}
     <AboutSection />

      {/* Featured projects */}
      <ProjectSection />

      {/* Skills */}
      <SkillsSection />

      {/* Research interests */}
      <ResearchSection />

      {/* Coding profile */}
      <CodingProfile />

      {/* Certificates */}
      <CertificatesSection />

      {/* CTA */}
      <CTASection />

    </>
  );
}
