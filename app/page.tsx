import { Hero } from "@/components/home/Hero";
import { MetricStrip } from "@/components/home/MetricStrip";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { WhatIBuild } from "@/components/home/WhatIBuild";
import { ProofTimeline } from "@/components/home/ProofTimeline";
import { SkillsGrid } from "@/components/home/SkillsGrid";
import { WritingSeeds } from "@/components/home/WritingSeeds";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MetricStrip />
      <FeaturedProjects />
      <WhatIBuild />
      <ProofTimeline />
      <SkillsGrid />
      <WritingSeeds />
      <ContactCTA />
    </>
  );
}
