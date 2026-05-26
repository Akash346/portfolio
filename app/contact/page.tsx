import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading
        eyebrow="Contact"
        title="The fastest way to reach me is email"
        description={profile.availability}
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <ContactRow icon={<Mail size={16} />} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
        <ContactRow icon={<Mail size={16} />} label="Alt email" value={profile.altEmail} href={`mailto:${profile.altEmail}`} />
        <ContactRow icon={<Phone size={16} />} label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s+/g, "")}`} />
        <ContactRow icon={<MapPin size={16} />} label="Location" value={profile.location} />
        <ContactRow icon={<LinkedinIcon size={16} />} label="LinkedIn" value="akash-nallagonda" href={profile.linkedin} external />
        <ContactRow icon={<GithubIcon size={16} />} label="GitHub" value="Akash346" href={profile.github} external />
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button href={`mailto:${profile.email}`}>
          <Mail size={16} /> Email me
        </Button>
        <Button href={profile.linkedin} variant="secondary" external>
          <LinkedinIcon size={16} /> LinkedIn
        </Button>
      </div>
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <div className="flex items-start gap-3 rounded-xl border border-border bg-surface/60 p-4">
      <span className="mt-0.5 grid h-8 w-8 place-items-center rounded-md bg-background text-accent-2">
        {icon}
      </span>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
          {label}
        </p>
        <p className="mt-0.5 text-sm text-text-main">{value}</p>
      </div>
    </div>
  );
  if (!href) return content;
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className="hover:[&_div]:border-accent-2/60">
      {content}
    </a>
  ) : (
    <a href={href} className="hover:[&_div]:border-accent-2/60">
      {content}
    </a>
  );
}
