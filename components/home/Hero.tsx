import { ArrowRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { HeroArchitecture } from "./HeroArchitecture";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-[0.25]" />
      <div aria-hidden className="absolute inset-0 bg-radial-fade" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 pt-20 pb-24 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-28">
        <div className="fade-up">
          <div className="flex flex-wrap items-center gap-2">
            <Chip variant="accent">Available for AI engineering roles</Chip>
            <Chip variant="ghost">{profile.location}</Chip>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-text-main sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
            {profile.name}.
            <br />
            <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
              {profile.title}.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base text-text-muted sm:text-lg">
            {profile.subline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/projects">
              View work <ArrowRight size={16} />
            </Button>
            <Button href={profile.resume} variant="secondary" external>
              <Download size={16} /> Download resume
            </Button>
            <Button href={profile.github} variant="ghost" external ariaLabel="GitHub">
              <GithubIcon size={16} /> GitHub
            </Button>
            <Button href={profile.linkedin} variant="ghost" external ariaLabel="LinkedIn">
              <LinkedinIcon size={16} /> LinkedIn
            </Button>
          </div>
        </div>

        <div className="fade-up [animation-delay:120ms]">
          <HeroArchitecture />
        </div>
      </div>
    </section>
  );
}
