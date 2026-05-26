import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.name}, ${profile.title}. ${profile.summary}`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading eyebrow="About" title="Story and direction" />

      <div className="mt-8 space-y-5 text-base text-text-muted leading-relaxed">
        <p>
          I am {profile.name}, an AI Engineer based in {profile.location}. I design and ship AI systems that connect language models to real data, real workflows, and real users.
        </p>
        <p>
          My production work lives inside the University of Cincinnati Digital Technology Solutions team, where I build on BearcatGPT, a campus scale AI assistant. I ship retrieval pipelines, multi agent systems, MCP integrations, and the kinds of automation pipelines that turn raw Microsoft Teams transcripts into structured intelligence for university leadership.
        </p>
        <p>
          On the side, I ship full stack AI products: study platforms, dealership analytics dashboards, computer vision safety tools, and no code automations that link Google Sheets, LLMs, and email into something useful. The common thread is engineering rigor: grounded outputs, structured tool use, cost awareness, and clear behavior contracts.
        </p>
        <p>
          I am looking for AI engineering roles where the bar is production quality and the work is honest. {profile.availability}
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        <Chip variant="accent">RAG and retrieval</Chip>
        <Chip variant="accent">LLM agents</Chip>
        <Chip variant="accent">Automation</Chip>
        <Chip variant="accent">Full stack AI</Chip>
        <Chip variant="accent">Applied ML</Chip>
      </div>
    </div>
  );
}
