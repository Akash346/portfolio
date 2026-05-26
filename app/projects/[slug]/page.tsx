import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { CaseStudyLayout } from "@/components/case-study/CaseStudyLayout";

type Params = { slug: string };

export function generateStaticParams() {
  return projects
    .filter((p) => p.slug !== "bearcatgpt")
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <CaseStudyLayout project={project}>
      <h2>One line summary</h2>
      <p>{project.summary}</p>

      <h2>Status</h2>
      <p>
        Detailed case study is in progress. The summary above and the metadata in the header are
        accurate. Architecture diagrams, hardest technical challenges, and full results writeups
        are being authored in the coming days.
      </p>

      <div className="callout">
        <span className="callout-title">What this project covers</span>
        <p style={{ marginBottom: 0 }}>{project.summary}</p>
      </div>

      <h2>Role</h2>
      <p>{project.role}.</p>

      <h2>Stack</h2>
      <ul>
        {project.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      {project.metrics.length > 0 && (
        <>
          <h2>Headline metrics</h2>
          <ul>
            {project.metrics.map((m) => (
              <li key={m.label}>
                <strong>{m.value}</strong> {m.label}
              </li>
            ))}
          </ul>
        </>
      )}
    </CaseStudyLayout>
  );
}
