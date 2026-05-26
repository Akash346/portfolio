import { Mail, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden border-y border-border/60">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-[0.18]" />
      <div aria-hidden className="absolute inset-0 bg-radial-fade" />

      <div className="relative mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-2">
          Let&apos;s build something
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-text-main sm:text-4xl">
          {profile.availability}
        </h2>
        <p className="mt-4 text-base text-text-muted">
          The fastest way to reach me is email. I reply within a business day.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href={`mailto:${profile.email}`}>
            <Mail size={16} /> {profile.email}
          </Button>
          <Button href={profile.linkedin} variant="secondary" external>
            <LinkedinIcon size={16} /> LinkedIn
          </Button>
          <Button href={profile.github} variant="secondary" external>
            <GithubIcon size={16} /> GitHub
          </Button>
          <Button href={profile.resume} variant="ghost" external>
            <Download size={16} /> Resume
          </Button>
        </div>
      </div>
    </section>
  );
}
