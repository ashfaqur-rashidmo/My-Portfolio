import type { Publication, ResearchProject } from "./types";

export const research = {
  introduction:
    "My research interests centre on medical image processing, computer vision and machine learning, with a broader interest in how research can be applied to real software systems.",
  interests: [
    {
      title: "Medical Image Processing",
      description:
        "Processing and analysing medical images to support clearer, more reliable interpretation.",
    },
    {
      title: "Computer Vision",
      description:
        "Understanding visual data through detection, segmentation and feature analysis.",
    },
    {
      title: "Machine Learning",
      description:
        "Building and evaluating models that learn patterns from data responsibly.",
    },
    {
      title: "Web Development",
      description:
        "Using modern web engineering to make research tools accessible and usable.",
    },
  ],
  methodology: [
    {
      step: "01",
      title: "Literature review",
      description: "Study existing work and identify a focused, meaningful question.",
    },
    {
      step: "02",
      title: "Data preparation",
      description: "Collect, clean and organise data with attention to quality and privacy.",
    },
    {
      step: "03",
      title: "Experimentation",
      description: "Prototype methods, compare approaches and record results carefully.",
    },
    {
      step: "04",
      title: "Evaluation",
      description: "Assess outcomes with appropriate measures and document limitations.",
    },
  ],
  /** No current research projects have been supplied — keep the empty state honest. */
  projects: [] as ResearchProject[],
  publications: [] as Publication[],
  note: "Add current research projects and publications through the admin dashboard when available.",
} as const;
