# Md. Ashfaqur Rashid — Professional Portfolio

A premium developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Motion**, and **Lucide icons**. Includes a complete light/dark theme, a branded AR loader, and a frontend-only admin demonstration.

> **Honest content policy:** no professional experience, achievements, publications or certifications are invented. Project details, social handles and certificates that were not supplied are clearly marked as editable placeholders. The contact form validates locally and does **not** send messages. Admin edits are in-memory only and are **not saved**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Verify with `npm run lint && npm run build && npm run start`.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Hero, computed stats, about preview, featured projects, skills, research interests, coding profile, certificates, CTA |
| `/about` | Biography, IIUC education, research interests, technical journey, philosophy, career goals |
| `/skills` | Frontend / Backend / Programming / Tools |
| `/projects` | Five project entries with category filtering |
| `/projects/[slug]` | Dynamic detail pages with honest empty states |
| `/research` | Interests, methodology, research projects (empty state), publications (empty state) |
| `/education` | IIUC degree, timeline, coursework, certifications |
| `/contact` | Contact channels + Zod-validated form with honest success state |
| `/certificates` | Sample certificate gallery, clearly labeled |
| `/admin` | Frontend CRUD demonstration for projects, skills, education, research, messages, settings |

## Structure

```
app/                  routes and global layout (providers, navbar, footer)
components/
  portfolio/          hero, project/skill cards, GitHub overview, contact form, grid
  admin/              shell and in-memory CRUD dashboard
  ui/                 reusable primitives (Card, Badge, EmptyState, Skeleton)
  Navbar.tsx, footer.tsx, Hero-Section.tsx, loader*, theme*, reveal
data/                 all content separated from UI
  profile, projects, skills, education, research, certificates, admin-mock, index, types
lib/                  format + utilities
```

Stats in `data/index.ts` are computed from records — nothing is hard-coded.

## Icon assets

The hero social rails use free line icons downloaded from **IconScout** and stored locally in
`public/images/social/` (Codeforces, CodeChef, LeetCode, AtCoder). They are inverted in dark
mode for contrast. See each icon's page on IconScout for its license details.

## Theme, motion and loader

- Deep navy / electric blue / purple & cyan palette; light = white/soft gray, dark = deep navy
- Theme preference is applied before hydration (`theme-script.tsx`) and toggled client-side
- `motion` powers scroll reveals and entrance animations; `prefers-reduced-motion` disables motion
- `LoaderProvider` shows the branded AR loader on first visit, internal navigation, and deployed links

## Placeholders to replace

- `data/profile.ts` — LeetCode and CodeChef URLs (`null`), real social handles, CV path
- `data/projects.ts` — descriptions, technologies, features, screenshots, GitHub/live links
- `data/education.ts` — coursework list, earlier education, certifications
- `data/research.ts` — current research projects, publications when available
- `data/certificates.ts` — sample records with `SAMPLE-` IDs
- `public/images/ashfaq11.jpg`, `public/images/Logo/logo1.png`, project artwork, CV PDF

## Dependencies added beyond the scaffold

- `react-hook-form`, `@hookform/resolvers`, `zod` — validated contact form

MongoDB and real authentication are intentionally not wired in this phase; the data layer is centralized so database queries can replace static imports later without touching the UI.
