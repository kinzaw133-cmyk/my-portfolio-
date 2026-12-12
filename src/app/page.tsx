import {
  heroRoles,
  me,
  projects,
  techSkillGrid,
  thingsILove,
  toolGrid,
} from "@/lib/data";
import { AboutTabs } from "@/components/AboutTabs";
import { BackToTop } from "@/components/BackToTop";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { CertificatesSection } from "@/components/CertificatesSection";
import { ContactForm } from "@/components/ContactForm";
import { FeaturedTiltCard } from "@/components/FeaturedTiltCard";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { TechIcon } from "@/components/TechIcon";

function ThingIcon({ kind }: { kind: "code" | "ai" | "design" }) {
  if (kind === "code") {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  if (kind === "ai") {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2a3 3 0 00-3 3v7a3 3 0 006 0V5a3 3 0 00-3-3z" />
        <path d="M19 10v2a7 7 0 01-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="22" />
      </svg>
    );
  }
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <Preloader />
      <BackgroundEffects />
      <Navbar initialActive="hero" />

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section id="hero">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="max-w-3xl">
                <span className="block text-[26px] font-normal text-[var(--text-color)] sm:text-[28px]">
                  Hi, I&apos;m
                </span>
                <h1 className="hero-name mt-1">{me.name}</h1>

                {/* 3 Reference Showcase Role Pills */}
                <div className="mt-5 flex flex-wrap gap-3">
                  {heroRoles.map((role) => (
                    <span key={role} className="btn-showcase">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-[#c471ed]"
                      >
                        <path d="M12 2l2.4 7.2H22l-6 4.4 2.3 7.2L12 16.4l-6.3 4.4 2.3-7.2-6-4.4h7.6z" />
                      </svg>
                      {role}
                    </span>
                  ))}
                </div>

                <p className="mt-6 max-w-2xl text-[16px] font-light leading-relaxed text-[var(--muted-text)]">
                  I build responsive full-stack web apps, voice-driven AI tools,
                  and interactive 3D games using{" "}
                  <span className="font-normal text-[var(--text-color)]">
                    React, Next.js, TypeScript, Supabase, and Python/Django
                  </span>
                  . Turning thoughtful design into practical, reliable software.
                </p>

                {/* Social Icons */}
                <div className="mt-6 flex items-center gap-5 text-[18px]">
                  <a
                    href={me.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="text-[var(--text-color)] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#415de6]"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49v-1.72c-2.78.62-3.37-1.36-3.37-1.36-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.3 9.3 0 015 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.26 10.26 0 0022 12.26C22 6.58 17.52 2 12 2z" />
                    </svg>
                  </a>
                  <a
                    href={me.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="text-[var(--text-color)] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#415de6]"
                  >
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>
                  <a
                    href={`mailto:${me.email}`}
                    aria-label="Email"
                    className="text-[var(--text-color)] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#415de6]"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M22 7l-10 7L2 7" />
                    </svg>
                  </a>
                </div>

                {/* Primary CTAs */}
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#contact" className="primary-bg-btn">
                    Contact Me
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                  <a
                    href={me.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-cv"
                  >
                    Download CV
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* THINGS I LOVE SECTION */}
        <section id="things-i-love" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="text-center">
              <span className="theme-button">
                <span className="theme-text">What I Do</span>
              </span>
              <h2 className="section-heading">Things I Love</h2>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {thingsILove.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.12}>
                  <div className="glass-card flex h-full flex-col items-center p-7 text-center">
                    <div
                      className="flex h-[74px] w-[74px] items-center justify-center rounded-full text-white shadow-lg"
                      style={{
                        background:
                          "linear-gradient(135deg, #e64157 0%, #850dd5 52%, #415de6 100%)",
                      }}
                    >
                      <ThingIcon kind={item.icon} />
                    </div>
                    <h3 className="mt-5 text-[18px] font-semibold text-[var(--text-color)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-[var(--muted-text)]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT ME SECTION */}
        <section id="about" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="text-center">
              <span className="theme-button">
                <span className="theme-text">Who Am I?</span>
              </span>
              <h2 className="section-heading">About Me</h2>
            </Reveal>

            <Reveal delay={0.1}>
              <AboutTabs />
            </Reveal>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="text-center">
              <span className="theme-button">
                <span className="theme-text">What I Know</span>
              </span>
              <h2 className="section-heading">Skills</h2>
            </Reveal>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {techSkillGrid.map((skill, idx) => (
                <Reveal
                  key={skill.name}
                  delay={(idx % 6) * 0.06}
                  className="w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.75rem)] lg:w-[calc(16.666%-0.85rem)]"
                >
                  <div className="skill-card h-full">
                    <div className="skill-image">
                      <TechIcon name={skill.name} iconKey={skill.key} />
                    </div>
                    <p className="skill-name">{skill.name}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* TOOLS SECTION */}
        <section id="tools" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="text-center">
              <span className="theme-button">
                <span className="theme-text">What I Use</span>
              </span>
              <h2 className="section-heading">Tools</h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {toolGrid.map((tool, idx) => (
                <Reveal key={tool.name} delay={(idx % 5) * 0.06}>
                  <div className="skill-card">
                    <div className="skill-image">
                      <TechIcon name={tool.name} iconKey={tool.key} />
                    </div>
                    <p className="skill-name">{tool.name}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATES / TIMELINES SECTION */}
        <section id="timelines" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="text-center">
              <span className="theme-button">
                <span className="theme-text">Achievements</span>
              </span>
              <h2 className="section-heading">Certificates</h2>
            </Reveal>

            <CertificatesSection />
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="text-center">
              <span className="theme-button">
                <span className="theme-text">My Work</span>
              </span>
              <h2 className="section-heading">Projects</h2>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, idx) => (
                <Reveal key={project.slug} delay={(idx % 3) * 0.08}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS 3D TILT SHOWCASE */}
        <section id="featured-projects" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="text-center">
              <span className="theme-button">
                <span className="theme-text">Spotlight</span>
              </span>
              <h2 className="section-heading flex flex-wrap items-center justify-center gap-3">
                <span>Featured Projects</span>
                <span className="relative inline-block px-3 py-0.5 text-white">
                  <svg
                    viewBox="0 0 260 54"
                    preserveAspectRatio="none"
                    className="absolute inset-0 -z-10 h-full w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="brushGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#e64157" />
                        <stop offset="55%" stopColor="#850dd5" />
                        <stop offset="100%" stopColor="#415de6" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M6 20 C52 5, 210 6, 252 16 C258 26, 250 42, 236 44 C172 52, 42 50, 12 42 C3 38, 2 26, 6 20 Z"
                      fill="url(#brushGrad)"
                      opacity="0.88"
                    />
                  </svg>
                  Crafted with Passion
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <FeaturedTiltCard />
            </Reveal>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="text-center">
              <span className="theme-button">
                <span className="theme-text">Contact</span>
              </span>
              <h2 className="section-heading">Get In Touch</h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--muted-text)]">
                Open to full-stack internships, junior roles, and project
                collaborations.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        id="footer"
        className="relative z-10 border-t border-[var(--card-border)] py-8 text-center"
      >
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-[14px] tracking-[0.5px] text-[var(--muted-text)]">
            Copyright &copy; {me.name}. All Rights Reserved 2026
          </p>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
