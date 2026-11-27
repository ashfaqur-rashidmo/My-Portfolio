import type { EducationRecord } from "./types";

export const education = {
  primary: {
    degree: "BSc in Computer Science and Engineering",
    institution: "International Islamic University Chittagong (IIUC)",
    location: "Chattogram, Bangladesh",
    period: "2023 — Present",
    details:
      "Undergraduate programme in computer science and engineering. Add specific academic details here when available.",
  } satisfies EducationRecord,
  timeline: [
    {
      period: "2023 — Present",
      title: "BSc in Computer Science and Engineering",
      institution: "IIUC, Chattogram",
      description: "Current undergraduate programme.",
    },
    {
      period: "Earlier education",
      title: "Secondary and higher secondary education",
      institution: "Details to be added",
      description: "Add school, board and year information here.",
    },
  ],
  /** Placeholder list — replace with the actual course list. */
  coursework: [
    "Data Structures and Algorithms",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering",
    "Machine Learning",
    "Digital Image Processing",
  ],
  certifications: [] as string[],
  note: "Coursework and earlier education are editable placeholders.",
} as const;
