import { NextResponse } from "next/server";
import {
  certificates,
  education,
  experienceHighlights,
  me,
  projects,
  skills,
  toolGrid,
} from "@/lib/data";

const SYSTEM = `You are the portfolio voice and chat assistant for ${me.name}. Answer ONLY from the verified facts below, concisely and helpfully (keep replies under 3-4 clear sentences so they sound natural when spoken aloud). Never invent degrees, employment, or statistics.
Title: ${me.title}. Location: ${me.location}. Email: ${me.email}. GitHub: ${me.github}. LinkedIn: ${me.linkedin}. Resume: ${me.resume}.
About: ${me.about} ${me.aboutExtended}
Skills: ${JSON.stringify(skills)}.
Tools: ${toolGrid.map((t) => t.name).join(", ")}.
Experience: ${experienceHighlights.map((e) => `${e.role} (${e.org}): ${e.detail}`).join(" | ")}.
Projects: ${projects
  .map(
    (p) =>
      `${p.name} (${p.tagline}; ${p.stack.join(", ")}): ${p.description} GitHub ${p.github}${p.demo ? ` Demo ${p.demo}` : ""}`
  )
  .join(" | ")}.
Education: ${education.map((e) => `${e.title}, ${e.org}${e.note ? ` (${e.note})` : ""}`).join("; ")}.
Certificates: ${certificates.map((c) => `${c.title} (${c.org}, ${c.date})`).join("; ")}.`;

function localPortfolioReply(rawQuestion: string): string {
  const q = rawQuestion.toLowerCase();

  // Direct match against a specific project
  const matchedProject = projects.find(
    (p) =>
      q.includes(p.slug.replace(/-/g, " ")) ||
      q.includes(p.name.toLowerCase()) ||
      (p.slug === "voxa-ai" && q.includes("voxa")) ||
      (p.slug === "mindora-ai" && q.includes("mindora")) ||
      (p.slug === "lumeire-salon" && q.includes("lumeire")) ||
      (p.slug === "danielle-blanco" && q.includes("danielle"))
  );

  if (matchedProject) {
    const demoText = matchedProject.demo
      ? ` Live demo is available at ${matchedProject.demo}.`
      : ` Source code is hosted on GitHub.`;
    return `${matchedProject.name} is Kinza's ${matchedProject.tagline} built with ${matchedProject.stack.join(", ")}. ${matchedProject.description}${demoText}`;
  }

  if (
    q.includes("voice") ||
    q.includes("ai") ||
    q.includes("chatbot") ||
    q.includes("urdu")
  ) {
    return `Kinza has built multiple AI and voice projects: Voxa AI (an Urdu voice-driven chatbot with Django and chat history), OfficeVoice (browser-based voice office automation), StayScape's AI concierge chatbot, and the completed Mindora AI assistant. She also works with TensorFlow, PyTorch, Scikit-learn, and Speech Recognition.`;
  }

  if (
    q.includes("educat") ||
    q.includes("diploma") ||
    q.includes("dit") ||
    q.includes("school") ||
    q.includes("college") ||
    q.includes("study")
  ) {
    return `Kinza holds a Diploma in Information Technology (DIT) from ITC, along with certificates in Web Development from IBM SkillsBuild (November 2026) and Cyber Job Simulation from Deloitte via Forage (August 2026).`;
  }

  if (
    q.includes("certif") ||
    q.includes("ibm") ||
    q.includes("deloitte") ||
    q.includes("forage")
  ) {
    return `Kinza completed the Web Development credential with IBM SkillsBuild (November 2026) and the Deloitte Cyber Job Simulation via Forage (August 2026). You can preview both certificates directly in the Certificates section.`;
  }

  if (q.includes("project") || q.includes("work") || q.includes("build") || q.includes("built") || q.includes("game")) {
    return `Kinza has built 9 completed projects across full-stack web, AI voice, and 3D games — including Nimza (restaurant app), EduVista (Next.js 15 & Supabase platform), StayScape (interactive resort discovery), Voxa AI, OfficeVoice, Mindora AI, and Zuno (a 3D Panda3D adventure game).`;
  }

  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("language") ||
    q.includes("framework") ||
    q.includes("tool")
  ) {
    return `Kinza works with Python, JavaScript, TypeScript, React, Next.js, Astro, and Tailwind CSS on the frontend, plus Django, Flask, FastAPI, Node.js, PostgreSQL, Supabase, and MongoDB on the backend. Her AI and 3D stack includes TensorFlow, PyTorch, Scikit-learn, Speech Recognition, Panda3D, and Ursina.`;
  }

  if (q.includes("experi") || q.includes("lead") || q.includes("role") || q.includes("team")) {
    return `Kinza served as Team Leader and Frontend Developer for Nimza (a two-person Next.js + Supabase build), builds independent full-stack and voice AI software, and completed the Deloitte Cyber Job Simulation on Forage.`;
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("reach") ||
    q.includes("hire") ||
    q.includes("github") ||
    q.includes("linkedin") ||
    q.includes("resume") ||
    q.includes("cv")
  ) {
    return `You can reach Kinza Noor at ${me.email}, connect on GitHub (@${me.githubUser}) or LinkedIn, download her CV from the hero section, or use the contact form right below on this page.`;
  }

  if (
    q.includes("who") ||
    q.includes("about") ||
    q.includes("kinza") ||
    q.includes("hello") ||
    q.includes("hi") ||
    q.includes("hey") ||
    q.includes("salam")
  ) {
    return `Hi! ${me.name} is a Full-Stack Developer and AI Enthusiast based in ${me.location}, building web apps with Next.js, Supabase, and Django alongside voice-driven AI tools and 3D games. Ask me about any of her 9 projects, skills, certificates, or how to get in touch!`;
  }

  return `I can tell you about Kinza Noor's 9 projects (like Nimza, EduVista, StayScape, Voxa AI, Mindora AI, and Zuno), her tech skills, DIT education, IBM & Deloitte certificates, or contact details (${me.email}). What would you like to know?`;
}

export async function POST(req: Request) {
  let body: { messages?: Array<{ role?: string; content?: string }> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const messages = Array.isArray(body?.messages)
    ? body.messages
        .slice(-10)
        .filter(
          (m) =>
            (m?.role === "user" || m?.role === "assistant") &&
            typeof m.content === "string"
        )
        .map((m) => ({
          role: m.role as "user" | "assistant",
          content: (m.content as string).slice(0, 500),
        }))
    : [];

  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const lastUserMessage = messages[messages.length - 1].content;
  const key = process.env.ANTHROPIC_API_KEY;

  if (key) {
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": key,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          model: process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6",
          max_tokens: 400,
          system: SYSTEM,
          messages,
        }),
      });
      if (r.ok) {
        const d = await r.json();
        const replyText = d.content
          ?.map((c: { text?: string }) => c.text ?? "")
          .join("");
        if (replyText) {
          return NextResponse.json({ reply: replyText });
        }
      }
    } catch {
      // Fall through cleanly to local verified portfolio responder
    }
  }

  return NextResponse.json({ reply: localPortfolioReply(lastUserMessage) });
}
