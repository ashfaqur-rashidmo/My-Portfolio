"use client";

import React from 'react';

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { profile } from "@/data";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
];


const Navbar = () => {
     const pathname = usePathname();
      const [menuOpen, setMenuOpen] = useState(false);
    
      function isActive(href: string) {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(href + "/");
      }

    return (
       <header className="glass-header sticky top-0 z-50">
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        <Link href="/" className="group flex items-center" aria-label="Home">
          <Image src="/images/Logo/logo1.png" width={80}
    height={54} alt="Portfolio logo" className="transition-transform group-hover:scale-105" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                isActive(item.href)
                  ? "text-brand"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {item.label}
              {isActive(item.href) ? (
                <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={profile.cvPath}
            download
            className="hidden items-center gap-2 rounded-xl bg-brand px-3.5 py-2 text-[13px] font-semibold text-primary-foreground shadow-sm shadow-brand/25 transition hover:opacity-90 sm:inline-flex"
          >
            <Download className="size-4" />
            Download CV
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-background text-foreground lg:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav className="border-t border-border bg-background lg:hidden" aria-label="Mobile navigation">
          <div className="container-page grid gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-brand-soft text-brand"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={profile.cvPath}
              download
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-3 py-2.5 text-sm font-semibold text-primary-foreground sm:hidden"
            >
              <Download className="size-4" />
              Download CV
            </a>
          </div>
        </nav>
      ) : null}
    </header>
    );
};

export default Navbar;