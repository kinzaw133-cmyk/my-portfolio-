"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  education,
  experienceHighlights,
  me,
  skills,
} from "@/lib/data";

type TabKey = "skills" | "education" | "experience";

export function AboutTabs() {
  const [activeTab, setActiveTab] = useState<TabKey>("skills");

  return (
    <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
      {/* Left Portrait Column */}
      <div className="flex justify-center lg:col-span-5">
        <div className="about-portrait">
          <img src={me.portrait} alt={me.name} className="pic" />
        </div>
      </div>

      {/* Right Bio & Interactive Tabs Column */}
      <div className="lg:col-span-7">
        <p className="text-[15.5px] leading-relaxed text-[var(--muted-text)]">
          {me.about}
        </p>
        <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--muted-text)]">
          {me.aboutExtended}
        </p>

        {/* Reference Tab Buttons */}
        <div className="mt-7 flex flex-wrap gap-7 border-b border-[var(--card-border)] pb-2">
          {(
            [
              { key: "skills", label: "Skills" },
              { key: "education", label: "Education" },
              { key: "experience", label: "Experience" },
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`relative pb-2 text-[15.5px] font-medium transition-colors ${
                  isActive
                    ? "text-[var(--text-color)]"
                    : "text-[var(--muted-text)] hover:text-[var(--text-color)]"
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="aboutActiveUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full"
                    style={{ backgroundImage: "var(--underline-gradient)" }}
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Animated Tab Panel Content */}
        <div className="mt-5 min-h-[190px]">
          <AnimatePresence mode="wait">
            {activeTab === "skills" && (
              <motion.ul
                key="skills"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-3"
              >
                {Object.entries(skills).map(([group, items]) => (
                  <li key={group} className="text-[14.5px]">
                    <span className="font-semibold text-[#e64157]">{group}</span>
                    <br />
                    <span className="text-[var(--muted-text)]">
                      {items.join(" · ")}
                    </span>
                  </li>
                ))}
              </motion.ul>
            )}

            {activeTab === "education" && (
              <motion.ul
                key="education"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                {education.map((item) => (
                  <li key={item.title} className="text-[14.5px]">
                    <span className="font-semibold text-[#e64157]">
                      {item.org}
                    </span>
                    <div className="mt-0.5 font-medium text-[var(--text-color)]">
                      {item.title}
                    </div>
                    {item.note && (
                      <div className="mt-0.5 text-[13.5px] text-[var(--muted-text)]">
                        {item.note}
                      </div>
                    )}
                  </li>
                ))}
              </motion.ul>
            )}

            {activeTab === "experience" && (
              <motion.ul
                key="experience"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                {experienceHighlights.map((exp) => (
                  <li key={exp.role} className="text-[14.5px]">
                    <span className="font-semibold text-[#e64157]">
                      {exp.role}
                    </span>
                    <div className="text-[13px] text-[var(--text-color)] opacity-80">
                      {exp.org}
                    </div>
                    <p className="mt-0.5 text-[13.5px] text-[var(--muted-text)]">
                      {exp.detail}
                    </p>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
