import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import  Logo  from "../public/images/Logo/logo.png";
import { profile } from "@/data";

const quickLinks = [
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/education", label: "Education" },
  { href: "/certificates", label: "Certificates" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image src={Logo} alt="" width={32} height={32} />
              <span className="font-display text-sm font-bold tracking-tight">
                MD. ASHFAQUR RASHID
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              {profile.role} exploring web development, computer vision and
              machine learning while working toward higher studies and research.
            </p>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="size-3.5 text-brand" />
              {profile.location}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
              Explore
            </h3>
            <ul className="mt-4 grid gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
              Elsewhere
            </h3>
            <ul className="mt-4 grid gap-2.5">
              <li>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand"
                >
                  <GithubIcon className="size-3.5" /> GitHub <ArrowUpRight className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand"
                >
                  <LinkedinIcon className="size-3.5" /> LinkedIn <ArrowUpRight className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href={profile.socials.email}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand"
                >
                  <Mail className="size-3.5" /> Email <ArrowUpRight className="size-3" />
                </a>
              </li>
              <li className="text-xs text-muted-foreground/70" title="Add profile URLs in data/profile.ts">
                Replace coding profile URLs in data/profile.ts
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Md. Ashfaqur Rashid. All rights reserved.</span>
          <span className="font-mono">Designed &amp; built with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
