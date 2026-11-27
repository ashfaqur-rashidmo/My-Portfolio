"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  BookOpen,
  FolderGit2,
  GraduationCap,
  LayoutDashboard,
  Mail,
  Menu,
  Search,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import { adminSections } from "@/data/admin-mock";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const icons: Record<string, typeof LayoutDashboard> = {
  overview: LayoutDashboard,
  projects: FolderGit2,
  skills: Sparkles,
  education: GraduationCap,
  research: BookOpen,
  messages: Mail,
  settings: Settings,
};

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-muted/40">
      {open ? (
        <button type="button" aria-label="Close sidebar" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-black/40 lg:hidden" />
      ) : null}

      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border bg-surface transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo size={36} />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-xs font-bold">Portfolio Admin</span>
              <span className="text-[10px] text-muted-foreground">Content studio</span>
            </span>
          </Link>
          <button type="button" onClick={() => setOpen(false)} className="text-muted-foreground lg:hidden" aria-label="Close sidebar">
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Workspace</p>
          {adminSections.map((item) => {
            const Icon = icons[item.key];
            const active = item.key === "overview" && pathname === "/admin";
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${active ? "bg-brand-soft text-brand" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
              >
                <Icon className="size-4" /> {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border p-4">
          <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
            <X className="size-4" /> View portfolio
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-xl sm:px-6">
          <button type="button" onClick={() => setOpen(true)} className="text-muted-foreground lg:hidden" aria-label="Open sidebar">
            <Menu className="size-5" />
          </button>
          <div className="relative hidden max-w-sm flex-1 sm:block">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input type="search" placeholder="Search records…" className="field pl-9" aria-label="Search records" />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" aria-label="Notifications" className="relative inline-flex size-9 items-center justify-center rounded-xl border border-border text-muted-foreground">
              <Bell className="size-4" />
              <span className="absolute right-2 top-2 size-1.5 rounded-full bg-brand" />
            </button>
            <ThemeToggle />
            <span className="ml-1 flex size-9 items-center justify-center rounded-full bg-brand-soft font-display text-xs font-bold text-brand">AR</span>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
