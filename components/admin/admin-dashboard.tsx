"use client";

import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  FileText,
  FolderGit2,
  GraduationCap,
  Mail,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import {
  certificates,
  education,
  profile,
  projects,
  research,
  skillGroups,
  type Project,
} from "@/data";
import { mockMessages } from "@/data/admin-mock";
import { Badge, Card, EmptyState } from "@/components/ui/primitives";

type Draft = { title: string; category: string; tagline: string; status: Project["status"] };

export function AdminDashboard() {
  const [projectList, setProjectList] = useState<Project[]>(projects);
  const [skillList, setSkillList] = useState(skillGroups);
  const [dialog, setDialog] = useState<{ slug?: string; draft: Draft } | null>(null);
  const [skillName, setSkillName] = useState("");
  const [edu, setEdu] = useState({ degree: education.primary.degree, institution: education.primary.institution, period: education.primary.period });
  const [researchTitle, setResearchTitle] = useState("");
  const [researchItems, setResearchItems] = useState<{ title: string; status: string }[]>([]);
  const [settings, setSettings] = useState({ name: profile.name, role: profile.role, email: profile.email });

  function saveProject() {
    if (!dialog) return;
    const draft = dialog.draft;
    if (!draft.title.trim()) return;
    if (dialog.slug) {
      setProjectList((list) =>
        list.map((item) =>
          item.slug === dialog.slug
            ? { ...item, title: draft.title, category: draft.category, tagline: draft.tagline, status: draft.status }
            : item
        )
      );
    } else {
      setProjectList((list) => [
        ...list,
        {
          slug: draft.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `project-${list.length + 1}`,
          title: draft.title,
          category: draft.category || "General",
          tagline: draft.tagline || "Details to be added.",
          description: "Details to be added.",
          cover: "/images/screens/dashboard.svg",
          screenshots: [],
          stack: [],
          github: null,
          live: null,
          status: draft.status,
          year: "To be added",
          role: "To be added",
          features: [],
          challenges: [],
          featured: false,
          isPlaceholder: true,
        },
      ]);
    }
    setDialog(null);
  }

  function addSkill() {
    const name = skillName.trim();
    if (!name) return;
    setSkillList((list) =>
      list.map((group, index) =>
        index === 0 ? { ...group, skills: [...group.skills, { name }] } : group
      )
    );
    setSkillName("");
  }

  const metrics = [
    { label: "Projects", value: projectList.length, icon: FolderGit2 },
    { label: "Skill groups", value: skillList.length, icon: Sparkles },
    { label: "Sample certificates", value: certificates.length, icon: FileText },
    { label: "Messages", value: mockMessages.length, icon: Mail },
  ];

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">Content studio</span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Overview</h1>
          <p className="mt-2 text-sm text-muted-foreground">Manage the records that appear across your portfolio.</p>
        </div>
        <button type="button" onClick={() => setDialog({ draft: { title: "", category: "", tagline: "", status: "Planned" } })} className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-primary-foreground">
          <Plus className="size-4" /> Add project
        </button>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-4 text-xs leading-6 text-amber-800 dark:text-amber-200">
        <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
        <p><strong>Frontend demonstration:</strong> edits here use in-memory state only. Nothing is permanently saved and no backend is connected.</p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label} className="p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand"><Icon className="size-5" /></span>
              <p className="mt-5 font-display text-3xl font-bold">{metric.value.toString().padStart(2, "0")}</p>
              <p className="mt-1 text-xs font-semibold">{metric.label}</p>
            </Card>
          );
        })}
      </div>

      {/* Projects */}
      <section id="projects" className="mt-10">
        <h2 className="font-display text-xl font-bold">Projects</h2>
        <p className="mt-1 text-xs text-muted-foreground">Add, edit and remove showcase entries.</p>
        <Card className="mt-4 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead className="bg-muted/50 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                <tr><th className="px-5 py-3 font-semibold">Title</th><th className="px-4 py-3 font-semibold">Category</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-5 py-3 text-right font-semibold">Actions</th></tr>
              </thead>
              <tbody className="divide-y divide-border">
                {projectList.map((project) => (
                  <tr key={project.slug} className="hover:bg-muted/40">
                    <td className="px-5 py-4 font-semibold">{project.title}</td>
                    <td className="px-4 py-4 text-muted-foreground">{project.category}</td>
                    <td className="px-4 py-4"><Badge tone={project.status === "Completed" ? "success" : "neutral"}>{project.status}</Badge></td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <button type="button" aria-label={`Edit ${project.title}`} onClick={() => setDialog({ slug: project.slug, draft: { title: project.title, category: project.category, tagline: project.tagline, status: project.status } })} className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-brand"><Pencil className="size-3.5" /></button>
                        <button type="button" aria-label={`Delete ${project.title}`} onClick={() => setProjectList((list) => list.filter((item) => item.slug !== project.slug))} className="rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><Trash2 className="size-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      {/* Skills */}
      <section id="skills" className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="font-display text-xl font-bold">Skills</h2>
          <p className="mt-1 text-xs text-muted-foreground">Add a skill to the first group.</p>
          <div className="mt-4 flex gap-2">
            <input value={skillName} onChange={(event) => setSkillName(event.target.value)} placeholder="New skill" className="field" aria-label="New skill name" />
            <button type="button" onClick={addSkill} className="shrink-0 rounded-xl bg-brand px-4 text-xs font-semibold text-primary-foreground">Add</button>
          </div>
          <div className="mt-5 grid gap-3">
            {skillList.map((group) => (
              <div key={group.title} className="rounded-xl border border-border p-4">
                <p className="text-xs font-semibold">{group.title}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <button key={skill.name} type="button" title="Remove" onClick={() => setSkillList((list) => list.map((g) => g.title === group.title ? { ...g, skills: g.skills.filter((s) => s.name !== skill.name) } : g))} className="tag hover:border-destructive/40 hover:text-destructive">
                      {skill.name} <X className="ml-1 inline size-3" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-xl font-bold">Education</h2>
          <p className="mt-1 text-xs text-muted-foreground">Edit the information shown on the Education page.</p>
          <div className="mt-5 grid gap-4">
            {(["degree", "institution", "period"] as const).map((key) => (
              <label key={key} className="grid gap-2">
                <span className="text-xs font-semibold capitalize">{key}</span>
                <input className="field" value={edu[key]} onChange={(event) => setEdu({ ...edu, [key]: event.target.value })} />
              </label>
            ))}
          </div>
          <GraduationCap className="mt-5 size-4 text-brand" />
          <p className="mt-2 text-[11px] text-muted-foreground">Changes stay in this browser session only.</p>
        </Card>
      </section>

      {/* Research + messages */}
      <section id="research" className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="font-display text-xl font-bold">Research</h2>
          <p className="mt-1 text-xs text-muted-foreground">Add research projects for the public page.</p>
          <div className="mt-4 flex gap-2">
            <input value={researchTitle} onChange={(event) => setResearchTitle(event.target.value)} placeholder="Research project title" className="field" aria-label="Research project title" />
            <button type="button" onClick={() => { if (researchTitle.trim()) { setResearchItems((list) => [...list, { title: researchTitle.trim(), status: "Ongoing" }]); setResearchTitle(""); } }} className="shrink-0 rounded-xl bg-brand px-4 text-xs font-semibold text-primary-foreground">Add</button>
          </div>
          <div className="mt-5">
            {researchItems.length > 0 ? (
              <ul className="grid gap-3">
                {researchItems.map((item) => (
                  <li key={item.title} className="flex items-center gap-3 rounded-xl border border-border p-4">
                    <BookOpen className="size-4 text-brand" />
                    <span className="flex-1 text-sm font-medium">{item.title}</span>
                    <Badge tone="brand">{item.status}</Badge>
                    <button type="button" aria-label={`Remove ${item.title}`} onClick={() => setResearchItems((list) => list.filter((entry) => entry.title !== item.title))} className="text-muted-foreground hover:text-destructive"><Trash2 className="size-3.5" /></button>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState icon={<BookOpen className="size-5" />} title="No research projects yet" description={research.note} />
            )}
          </div>
        </Card>
        <div id="messages"><Card className="p-6">
          <h2 className="font-display text-xl font-bold">Contact messages</h2>
          <p className="mt-1 text-xs text-muted-foreground">Sample inbox — messages are not stored.</p>
          <ul className="mt-4 grid gap-3">
            {mockMessages.map((message) => (
              <li key={message.id} className="rounded-xl border border-border p-4">
                <p className="text-sm font-semibold">{message.subject}</p>
                <p className="mt-1 text-xs text-muted-foreground">{message.name} · {message.email}</p>
              </li>
            ))}
          </ul>
        </Card></div>
      </section>

      {/* Settings */}
      <section id="settings" className="mt-10">
        <Card className="p-6">
          <h2 className="font-display text-xl font-bold">Profile settings</h2>
          <p className="mt-1 text-xs text-muted-foreground">Read-only preview of the public profile.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {(["name", "role", "email"] as const).map((key) => (
              <label key={key} className="grid gap-2 rounded-xl border border-border p-4">
                <span className="flex items-center gap-2 text-[11px] text-muted-foreground"><UserRound className="size-3.5 text-brand" /> {key}</span>
                <input className="field" value={settings[key]} onChange={(event) => setSettings({ ...settings, [key]: event.target.value })} />
              </label>
            ))}
            {[
              ["Location", profile.location],
              ["University", profile.university],
              ["Career goal", profile.careerGoal],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-border p-4">
                <p className="text-[11px] text-muted-foreground">{label}</p>
                <p className="mt-1.5 text-sm font-medium">{value}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] text-muted-foreground">Settings are preview-only and are not persisted.</p>
        </Card>
      </section>

      {/* Dialog */}
      {dialog ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/60 p-4" role="dialog" aria-modal="true" aria-label="Project editor">
          <Card className="w-full max-w-lg p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">{dialog.slug ? "Edit project" : "Add project"}</h2>
              <button type="button" onClick={() => setDialog(null)} aria-label="Close" className="text-muted-foreground"><X className="size-5" /></button>
            </div>
            <div className="mt-6 grid gap-4">
              {(["title", "category", "tagline"] as const).map((key) => (
                <label key={key} className="grid gap-2">
                  <span className="text-xs font-semibold capitalize">{key}</span>
                  <input className="field" value={dialog.draft[key]} onChange={(event) => setDialog({ ...dialog, draft: { ...dialog.draft, [key]: event.target.value } })} />
                </label>
              ))}
              <label className="grid gap-2">
                <span className="text-xs font-semibold">Status</span>
                <select className="field" value={dialog.draft.status} onChange={(event) => setDialog({ ...dialog, draft: { ...dialog.draft, status: event.target.value as Project["status"] } })}>
                  <option>Planned</option><option>In progress</option><option>Completed</option>
                </select>
              </label>
            </div>
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={saveProject} className="rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-primary-foreground">Save (demo)</button>
              <button type="button" onClick={() => setDialog(null)} className="rounded-xl border border-border px-4 py-2.5 text-xs font-semibold">Cancel</button>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
