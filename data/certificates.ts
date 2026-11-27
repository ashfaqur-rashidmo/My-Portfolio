import type { Certificate } from "./types";

/**
 * Sample records for the UI preview. Every entry is explicitly marked as a
 * sample — replace this file with real, verified certifications when available.
 */
const sampleCertificates: Certificate[] = [
  {
    id: "cert-001",
    title: "Modern Web Development with React & Next.js",
    issuer: "Online Learning Platform",
    issueDate: "2026-08-14",
    credentialId: "SAMPLE-WD-001",
    verificationUrl: "https://example.com/verify/SAMPLE-WD-001",
    image: "/images/certificates/web-development.svg",
    category: "Web Development",
    type: "Certificate",
    description: "Placeholder record — replace with verified certification details.",
  },
  {
    id: "cert-002",
    title: "Machine Learning Fundamentals",
    issuer: "Online Learning Platform",
    issueDate: "2026-05-22",
    credentialId: "SAMPLE-ML-002",
    verificationUrl: "https://example.com/verify/SAMPLE-ML-002",
    image: "/images/certificates/machine-learning.svg",
    category: "Machine Learning",
    type: "Certificate",
    description: "Placeholder record — replace with verified certification details.",
  },
  {
    id: "cert-003",
    title: "Introduction to Artificial Intelligence",
    issuer: "Online Learning Platform",
    issueDate: "2026-02-10",
    credentialId: "SAMPLE-AI-003",
    verificationUrl: "https://example.com/verify/SAMPLE-AI-003",
    image: "/images/certificates/artificial-intelligence.svg",
    category: "Artificial Intelligence",
    type: "Certificate",
    description: "Placeholder record — replace with verified certification details.",
  },
  {
    id: "cert-004",
    title: "Full-Stack JavaScript Programming",
    issuer: "Skill Development Program",
    issueDate: "2025-11-03",
    credentialId: "SAMPLE-PROG-004",
    verificationUrl: "https://example.com/verify/SAMPLE-PROG-004",
    image: "/images/certificates/programming.svg",
    category: "Programming",
    type: "Certificate",
    description: "Placeholder record — replace with verified certification details.",
  },
  {
    id: "cert-005",
    title: "Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft",
    issueDate: "2025-09-18",
    credentialId: "SAMPLE-MS-005",
    verificationUrl: "https://example.com/verify/SAMPLE-MS-005",
    image: "/images/certificates/microsoft.svg",
    category: "Microsoft Certifications",
    type: "Certificate",
    description: "Placeholder record — replace with verified certification details.",
  },
  {
    id: "cert-006",
    title: "Academic Achievement",
    issuer: "International Islamic University Chittagong",
    issueDate: "2025-06-30",
    credentialId: "SAMPLE-ACA-006",
    verificationUrl: "https://example.com/verify/SAMPLE-ACA-006",
    image: "/images/certificates/academic.svg",
    category: "Academic Achievements",
    type: "Award",
    description: "Placeholder record — replace with verified certification details.",
  },
];

export const certificates: Certificate[] = sampleCertificates.map((item) => ({
  ...item,
  isSample: true,
}));

export const certificateCategories = Array.from(
  new Set(certificates.map((item) => item.category))
);
