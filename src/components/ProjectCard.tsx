import Link from "next/link";
import { Project } from "@/lib/data";

export function ProjectCard({ project }: { project: Project }) {
  const destinationUrl = project.demo || project.github;

  return (
    <article className="project-card flex h-full flex-col justify-between p-5">
      <div>
        {/* Top Row: Title + Stack left | Visit / Source pill right */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <Link href={`/projects/${project.slug}`} className="title">
              {project.name}
            </Link>
            <p className="stacks mt-0.5 truncate">
              {project.stack.slice(0, 4).join(" · ")}
            </p>
          </div>

          <div className="shrink-0">
            {project.badgeLabel ? (
              <span className="inline-block rounded-full bg-[#ffc107] px-3 py-1 text-[11.5px] font-semibold text-[#212529]">
                {project.badgeLabel}
              </span>
            ) : project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="visit-btn"
              >
                Visit ↗
              </a>
            ) : (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="visit-btn"
              >
                Source ↗
              </a>
            )}
          </div>
        </div>

        {/* Project Description */}
        <p className="description mt-3 line-clamp-3">{project.description}</p>
      </div>

      {/* Banner Container with Project Screenshot & Hover Overlay */}
      <div className="mt-4">
        <div className="banner-container group">
          <img
            src={project.image}
            alt={`${project.name} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />

          {/* Hover Overlay */}
          <div className="banner-overlay gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111] shadow-md transition hover:scale-105"
            >
              Case Study
            </Link>
            <a
              href={destinationUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#850dd5] px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:scale-105"
            >
              {project.demo ? "Live Demo ↗" : "GitHub ↗"}
            </a>
          </div>
        </div>

        {/* Footer links */}
        <div className="mt-3 flex items-center justify-between text-xs text-[var(--muted-text)]">
          <Link
            href={`/projects/${project.slug}`}
            className="font-medium text-[var(--text-color)] transition-colors hover:text-[#e64157]"
          >
            Read Details →
          </Link>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#415de6]"
          >
            GitHub Repository ↗
          </a>
        </div>
      </div>
    </article>
  );
}
