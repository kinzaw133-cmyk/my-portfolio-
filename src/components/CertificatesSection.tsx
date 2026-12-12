"use client";

import { useEffect, useState } from "react";
import { certificates } from "@/lib/data";
import { Reveal } from "./Reveal";

type CertificateItem = (typeof certificates)[number];

export function CertificatesSection() {
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
        {certificates.map((cert, idx) => (
          <Reveal key={cert.title} delay={idx * 0.12}>
            <div
              role="button"
              tabIndex={0}
              onClick={() => setSelected(cert)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(cert);
                }
              }}
              className="certificate-card h-full p-5"
            >
              <div className="grid grid-cols-12 items-center gap-4">
                <div className="col-span-4 flex h-[90px] items-center justify-center rounded-xl border border-white/10 bg-white/5 p-3">
                  <span
                    className={`text-center text-lg font-bold tracking-wider ${
                      cert.badge === "IBM" ? "text-[#4da6ff]" : "text-[#86bc25]"
                    }`}
                  >
                    {cert.badge}
                  </span>
                </div>
                <div className="col-span-8">
                  <h3 className="text-[1.1rem] font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-[0.9rem] leading-snug text-[#cccccc]">
                    {cert.org} · {cert.date}
                  </p>
                  <p className="mt-2.5 text-xs font-medium text-[#c471ed]">
                    Click to view certificate ↗
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Certificate Preview Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[1055] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificateModalTitle"
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 shadow-2xl"
            style={{ backgroundColor: "var(--modal-bg)", color: "var(--text-color)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--card-border)] px-6 py-4">
              <div>
                <h4
                  id="certificateModalTitle"
                  className="text-lg font-semibold"
                >
                  {selected.title}
                </h4>
                <p className="text-xs text-[var(--muted-text)]">
                  {selected.org} · {selected.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--card-border)] hover:bg-white/10"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <p className="mb-4 text-sm text-[var(--muted-text)]">
                {selected.summary}
              </p>
              <div className="h-[420px] w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-black/30">
                <iframe
                  src={`${selected.file}#view=FitH&navpanes=0`}
                  title={`${selected.title} PDF`}
                  className="h-full w-full"
                />
              </div>
              <div className="mt-4 flex justify-end gap-3">
                <a
                  href={selected.file}
                  target="_blank"
                  rel="noreferrer"
                  className="primary-bg-btn"
                >
                  Open Certificate PDF ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
