import type { Metadata } from "next";
import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.title}.`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="Resume" title="Resume PDF" description="Embedded below. Download for the printable version." />
        <Button href={profile.resume} external>
          <Download size={16} /> Download PDF
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface/60">
        <object
          data={profile.resume}
          type="application/pdf"
          className="h-[80vh] w-full"
          aria-label={`Resume PDF of ${profile.name}`}
        >
          <p className="p-6 text-sm text-text-muted">
            Your browser cannot display the embedded PDF.{" "}
            <a href={profile.resume} className="text-accent-2 underline">
              Download the resume
            </a>
            .
          </p>
        </object>
      </div>
    </div>
  );
}
