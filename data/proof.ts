export type ProofItem = {
  kind: "publication" | "talk" | "recognition" | "workshop";
  title: string;
  venue: string;
  year: string;
  description: string;
  link?: string;
};

export const proof: ProofItem[] = [
  {
    kind: "publication",
    title: "An AI Based Student Tracking System to Analyze Student Behavior",
    venue: "IEEE ICCCI 2024",
    year: "2024",
    description:
      "Real time classroom behavior analysis and automated attendance using YOLOv8 and face recognition.",
  },
  {
    kind: "publication",
    title: "Responsive Design using HTML and Tailwind CSS",
    venue: "IEEE ICCCI 2024",
    year: "2024",
    description:
      "Adaptive layouts, accessibility, and cross device user experience.",
  },
  {
    kind: "talk",
    title:
      "Transforming Learning and Teaching Assistance with BearcatGPT AI Agents",
    venue: "DTS AI Symposium",
    year: "2026",
    description:
      "Presented multi agent tutoring workflows and retrieval design to university leadership and faculty.",
  },
  {
    kind: "recognition",
    title: "Best Security Hack",
    venue: "MakeUC 2024",
    year: "2024",
    description: "Awarded for Secure Sight, the real time weapon detection platform.",
    link: "https://devpost.com/software/secure-sight",
  },
  {
    kind: "workshop",
    title: "Responsible AI workshops",
    venue: "RAISE AI Summit",
    year: "2025",
    description:
      "Guided 150 plus high school students through responsible AI workshops.",
  },
  {
    kind: "workshop",
    title: "GenAI and Copilot enablement",
    venue: "University of Cincinnati",
    year: "2025",
    description:
      "Trained 200 plus faculty and staff on generative AI and Microsoft Copilot.",
  },
];
