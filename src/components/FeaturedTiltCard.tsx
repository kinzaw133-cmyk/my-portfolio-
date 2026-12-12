"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { projects } from "@/lib/data";

export function FeaturedTiltCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
  );

  const featured = projects[0]; // Nimza flagship collaborative full-stack project

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
    );
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
    );
  };

  return (
    <div
      id="projectTiltCard"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className="glass-card mx-auto mt-10 max-w-[636px] overflow-hidden p-5 sm:p-7"
    >
      {/* 3D Floating Preview Showcase */}
      <div className="tilt-image overflow-hidden rounded-xl border border-white/15 shadow-lg">
        <img
          src={featured.image}
          alt={`${featured.name} showcase`}
          className="h-56 w-full object-cover object-top sm:h-72"
        />
      </div>

      {/* Centered Body with Depth Layering */}
      <div className="p-4 pt-6 text-center sm:p-6">
        <h3 className="tilt-title text-xl font-semibold text-[var(--text-color)]">
          {featured.name} — {featured.tagline}
        </h3>
        <p className="tilt-body mt-2 text-sm text-[var(--muted-text)]">
          {featured.stack.join(" · ")}
        </p>
        <p className="tilt-body mt-3 text-[16px] font-light leading-relaxed text-[var(--muted-text)]">
          {featured.description}
        </p>

        <div className="tilt-body mt-6 flex flex-wrap justify-center gap-3">
          {featured.demo && (
            <a
              href={featured.demo}
              target="_blank"
              rel="noreferrer"
              className="primary-bg-btn rounded-full"
            >
              Visit Live App ↗
            </a>
          )}
          <Link
            href={`/projects/${featured.slug}`}
            className="btn-showcase rounded-full"
          >
            View Case Study →
          </Link>
        </div>
      </div>
    </div>
  );
}
