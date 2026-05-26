import Link from "next/link";
import { Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <p className="text-sm font-medium text-text-main">{profile.name}</p>
          <p className="mt-1 text-sm text-text-muted">{profile.title}</p>
          <p className="mt-1 text-sm text-text-muted">{profile.location}</p>
        </div>
        <div className="text-sm">
          <p className="font-medium text-text-main">Direct</p>
          <ul className="mt-2 space-y-1.5 text-text-muted">
            <li>
              <a className="hover:text-text-main" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a className="hover:text-text-main" href={`mailto:${profile.altEmail}`}>
                {profile.altEmail}
              </a>
            </li>
            <li>
              <a className="hover:text-text-main" href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
                {profile.phone}
              </a>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-medium text-text-main">Find me</p>
          <ul className="mt-2 flex flex-col gap-1.5 text-text-muted">
            <li>
              <a className="inline-flex items-center gap-2 hover:text-text-main" href={profile.github} target="_blank" rel="noreferrer">
                <GithubIcon size={14} /> GitHub
              </a>
            </li>
            <li>
              <a className="inline-flex items-center gap-2 hover:text-text-main" href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon size={14} /> LinkedIn
              </a>
            </li>
            <li>
              <Link className="inline-flex items-center gap-2 hover:text-text-main" href="/contact">
                <Mail size={14} /> Contact page
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-center gap-2 hover:text-text-main" href="/resume">
                <FileText size={14} /> Resume
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-xs text-text-muted">
          <span>© {new Date().getFullYear()} {profile.name}. Built with Next.js on Vercel.</span>
          <span className="hidden sm:inline">Cincinnati, Ohio</span>
        </div>
      </div>
    </footer>
  );
}
