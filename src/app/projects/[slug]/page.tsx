import Link from "next/link";
import { notFound } from "next/navigation";
import { me, projects } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { BackToTop } from "@/components/BackToTop";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();

  return (
    <>
      <BackgroundEffects />
      <Navbar initialActive="projects" />

      <main className="relative z-10 mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-[var(--muted-text)] transition-colors hover:text-[var(--text-color)]"
        >
          <span>←</span> Back to Projects
        </Link>

        <div className="glass-card mt-6 p-6 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="theme-button">
                <span className="theme-text">{project.tagline}</span>
              </span>
              <h1 className="hero-name mt-4 text-3xl sm:text-4xl">
                {project.name}
              </h1>
            </div>

            {project.badgeLabel && (
              <span className="rounded-full bg-[#ffc107] px-3.5 py-1 text-xs font-semibold text-[#212529]">
                {project.badgeLabel}
              </span>
            )}
          </div>

          <p className="mt-5 text-[16px] leading-relaxed text-[var(--muted-text)]">
            {project.description}
          </p>

          {/* Project Thumbnail Banner */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--card-border)] shadow-lg">
            <img
              src={project.image}
              alt={`${project.name} preview`}
              className="aspect-video w-full object-cover object-top"
            />
          </div>

          {/* Tech Stack */}
          <div className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-color)]">
              Tech Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="btn-showcase text-xs">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Notes / Highlights */}
          {project.notes && project.notes.length > 0 && (
            <div className="mt-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-color)]">
                Key Highlights
              </h2>
              <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-[var(--muted-text)]">
                {project.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap gap-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="primary-bg-btn"
              >
                Live Demo ↗
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-cv"
            >
              View GitHub Source ↗
            </a>
          </div>
        </div>
      </main>

      <footer
        id="footer"
        className="relative z-10 border-t border-[var(--card-border)] py-8 text-center"
      >
        <p className="text-[14px] tracking-[0.5px] text-[var(--muted-text)]">
          Copyright &copy; {me.name}. All Rights Reserved 2026
        </p>
      </footer>

      <BackToTop />
    </>
  );
}
