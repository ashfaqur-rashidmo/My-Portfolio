import type { ContactMessage } from "./types";

/** Demo-only data for the admin interface. Nothing here is persisted. */
export const mockMessages: ContactMessage[] = [
  {
    id: "msg-001",
    name: "Example Visitor",
    email: "visitor@example.com",
    subject: "Sample enquiry",
    createdAt: "2026-11-20",
  },
];

export const adminSections = [
  { key: "overview", label: "Overview", href: "/admin" },
  { key: "projects", label: "Projects", href: "/admin#projects" },
  { key: "skills", label: "Skills", href: "/admin#skills" },
  { key: "education", label: "Education", href: "/admin#education" },
  { key: "research", label: "Research", href: "/admin#research" },
  { key: "messages", label: "Messages", href: "/admin#messages" },
  { key: "settings", label: "Profile settings", href: "/admin#settings" },
] as const;
