export const me = {
  brand: "Kinza Noor",
  name: "Kinza Noor",
  title: "Full-Stack Developer | AI Enthusiast",
  email: "kinzaw133@gmail.com",
  github: "https://github.com/kinzaw133-cmyk",
  githubUser: "kinzaw133-cmyk",
  linkedin: "https://linkedin.com/in/kinza-noor-188474453",
  location: "Karachi, Pakistan",
  resume: "/Kinza_Noor_Resume.pdf",
  portrait: "/images/kinza.jpg",
  about:
    "I'm Kinza Noor — an independent project developer building full-stack web apps, voice-driven AI tools, and 3D games. I work across React, Next.js, TypeScript, Supabase, and Python/Django to turn ideas into reliable, engaging software.",
  aboutExtended:
    "Focused on clean user interfaces and practical engineering, I have led frontend development for collaborative platforms like Nimza and built projects spanning interactive maps, Row Level Security backends, speech recognition assistants, and low-poly 3D experiences. I'm actively looking for opportunities to grow as a full-stack developer.",
};

export const heroRoles = [
  "Full-Stack Developer",
  "AI & Voice Tools",
  "UI & 3D Game Builder",
];

export type ThingILove = {
  title: string;
  description: string;
  icon: "code" | "ai" | "design";
};

export const thingsILove: ThingILove[] = [
  {
    title: "Full-Stack Development",
    description:
      "I love building end-to-end web applications with Next.js, React, Django, FastAPI, PostgreSQL, and Supabase.",
    icon: "code",
  },
  {
    title: "AI & Voice Integration",
    description:
      "I enjoy creating voice-driven assistants and intelligent tools using Python, TensorFlow, PyTorch, and Speech Recognition.",
    icon: "ai",
  },
  {
    title: "Interactive UI & 3D",
    description:
      "I enjoy crafting responsive interfaces with Tailwind CSS and Framer Motion alongside low-poly 3D games in Panda3D and Ursina.",
    icon: "design",
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["Python", "JavaScript", "TypeScript", "HTML", "CSS"],
  Frontend: ["React", "Next.js", "Astro", "Tailwind CSS"],
  Backend: ["Django", "Flask", "FastAPI", "Node.js"],
  Databases: ["PostgreSQL", "Supabase", "MongoDB", "SQLite"],
  "AI / ML": [
    "TensorFlow",
    "PyTorch",
    "Scikit-learn",
    "Speech Recognition",
    "Voice Integration",
  ],
  "Game Development": ["Panda3D", "Ursina"],
  Tools: ["Git", "GitHub", "VS Code", "Vercel", "Figma"],
};

export type IconGridItem = {
  name: string;
  key: string;
};

export const techSkillGrid: IconGridItem[] = [
  { name: "Python", key: "python" },
  { name: "JavaScript", key: "javascript" },
  { name: "TypeScript", key: "typescript" },
  { name: "HTML", key: "html" },
  { name: "CSS", key: "css" },
  { name: "React", key: "react" },
  { name: "Next.js", key: "nextjs" },
  { name: "Astro", key: "astro" },
  { name: "Tailwind CSS", key: "tailwind" },
  { name: "Django", key: "django" },
  { name: "Flask", key: "flask" },
  { name: "FastAPI", key: "fastapi" },
  { name: "Node.js", key: "nodejs" },
  { name: "PostgreSQL", key: "postgresql" },
  { name: "Supabase", key: "supabase" },
  { name: "TensorFlow", key: "tensorflow" },
  { name: "PyTorch", key: "pytorch" },
  { name: "Scikit-learn", key: "sklearn" },
  { name: "Voice AI", key: "voice" },
];

export const toolGrid: IconGridItem[] = [
  { name: "VS Code", key: "vscode" },
  { name: "Git", key: "git" },
  { name: "GitHub", key: "github" },
  { name: "Supabase", key: "supabase" },
  { name: "MongoDB", key: "mongodb" },
  { name: "SQLite", key: "sqlite" },
  { name: "Vercel", key: "vercel" },
  { name: "Figma", key: "figma" },
  { name: "Panda3D", key: "panda3d" },
  { name: "Ursina", key: "ursina" },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
  featured: boolean;
  notes?: string[];
  accent: string;
  image: string;
  badgeLabel?: string;
};

export const projects: Project[] = [
  {
    slug: "nimza",
    name: "Nimza",
    tagline: "Restaurant Management Application",
    featured: true,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    description:
      "A restaurant web application built as a two-person team. Kinza led the team and built the frontend; her teammate built the backend. Supabase powers data and backend functionality.",
    github: "https://github.com/kinzaw133-cmyk/Nimza",
    demo: "https://nimza-r.vercel.app",
    notes: ["Team of 2: team leader and frontend developer"],
    accent: "linear-gradient(135deg, #415de6 0%, #850dd5 52%, #e64157 100%)",
    image: "/projects/nimza.jpg",
  },
  {
    slug: "eduvista",
    name: "EduVista",
    tagline: "Education Management Platform",
    featured: true,
    stack: ["Next.js 15", "React 19", "TypeScript", "Supabase", "PostgreSQL"],
    description:
      "An education-focused web platform using Supabase authentication, PostgreSQL Row Level Security and Realtime functionality, with a Tailwind CSS interface.",
    github: "https://github.com/kinzaw133-cmyk/eduvista",
    demo: "https://eduvista-ao2j.vercel.app",
    notes: ["Supabase auth, Row Level Security and Realtime"],
    accent: "linear-gradient(135deg, #12c2e9 0%, #415de6 55%, #850dd5 100%)",
    image: "/projects/eduvista.jpg",
  },
  {
    slug: "stayscape",
    name: "StayScape",
    tagline: "Hotel & Resort Discovery Platform",
    featured: true,
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Leaflet",
      "Framer Motion",
    ],
    description:
      "A hotel and resort discovery site with interactive maps (Leaflet and OpenStreetMap), Framer Motion animations, Supabase for data and an AI concierge chatbot.",
    github: "https://github.com/kinzaw133-cmyk/stayscape-",
    notes: ["Interactive maps", "AI concierge chatbot"],
    accent: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 55%, #ec4899 100%)",
    image: "/projects/stayscape.jpg",
  },
  {
    slug: "voxa-ai",
    name: "Voxa AI",
    tagline: "AI Voice Chatbot",
    featured: true,
    stack: ["Python", "Django", "JavaScript", "AI Voice Integration"],
    description:
      "A voice-driven AI chatbot with Urdu voice interaction, voice controls and chat history.",
    github: "https://github.com/kinzaw133-cmyk/voxa-ai1",
    notes: ["Urdu voice interaction", "Voice controls", "Chat history"],
    accent: "linear-gradient(135deg, #850dd5 0%, #c471ed 50%, #f64f59 100%)",
    image: "/projects/voxa-ai.jpg",
  },
  {
    slug: "zuno",
    name: "Zuno",
    tagline: "3D Game Development",
    featured: true,
    stack: ["Python", "Panda3D"],
    description:
      "A low-poly 3D adventure game built with Python and Panda3D.",
    github: "https://github.com/kinzaw133-cmyk/zuno",
    accent: "linear-gradient(135deg, #059669 0%, #12c2e9 55%, #415de6 100%)",
    image: "/projects/zuno.jpg",
  },
  {
    slug: "officevoice",
    name: "OfficeVoice",
    tagline: "AI Voice-Based Office Automation",
    featured: true,
    stack: ["Python", "Django", "JavaScript", "HTML", "CSS"],
    description:
      "A voice-driven office automation project built with Django and browser-based voice input.",
    github: "https://github.com/kinzaw133-cmyk/officevoice",
    accent: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #e64157 100%)",
    image: "/projects/officevoice.jpg",
  },
  {
    slug: "danielle-blanco",
    name: "Danielle Blanco Firm",
    tagline: "Business Website",
    featured: false,
    stack: ["JavaScript", "CSS"],
    description: "A business website for a firm.",
    github: "https://github.com/kinzaw133-cmyk/DANIELLE-BLANCO-firm-",
    demo: "https://danielle-blanco.vercel.app/",
    accent: "linear-gradient(135deg, #334155 0%, #415de6 55%, #12c2e9 100%)",
    image: "/projects/danielle-blanco.jpg",
  },
  {
    slug: "lumeire-salon",
    name: "Lumeire Salon",
    tagline: "Salon Website",
    featured: false,
    stack: ["JavaScript", "CSS", "PostgreSQL (PL/pgSQL)"],
    description: "A website for a salon business.",
    github: "https://github.com/kinzaw133-cmyk/lumeire-salon-",
    accent: "linear-gradient(135deg, #be185d 0%, #e64157 55%, #fb7185 100%)",
    image: "/projects/lumeire-salon.jpg",
  },
  {
    slug: "mindora-ai",
    name: "Mindora AI",
    tagline: "AI Assistant",
    featured: false,
    stack: ["AI Integration"],
    description:
      "A completed AI assistant application built to streamline conversational support and everyday intelligent task workflows.",
    github: "https://github.com/kinzaw133-cmyk/mindor-ai",
    accent: "linear-gradient(135deg, #4f46e5 0%, #850dd5 55%, #12c2e9 100%)",
    image: "/projects/mindora-ai.jpg",
  },
];

export const education = [
  {
    title: "Diploma in Information Technology (DIT)",
    org: "ITC",
    note: "Information Technology foundations and practical computing skills",
  },
];

export const certificates = [
  {
    title: "Web Development",
    org: "IBM SkillsBuild",
    date: "November 2026",
    file: "/certificates/IBM-SkillsBuild-Web-Development.pdf",
    badge: "IBM",
    summary:
      "Credential in modern web development fundamentals covering frontend structure, styling, and interactive browser engineering.",
  },
  {
    title: "Cyber Job Simulation",
    org: "Deloitte (via Forage)",
    date: "August 2026",
    file: "/certificates/Deloitte-Cyber-Job-Simulation.pdf",
    badge: "Deloitte.",
    summary:
      "Practical cyber job simulation completed via Forage, analyzing security logs and identifying suspicious activity patterns.",
  },
];

export const journey = [
  {
    when: "ITC",
    text: "Diploma in Information Technology (DIT) at ITC.",
  },
  {
    when: "2026",
    text: "Built Nimza with a teammate, leading the team and the frontend.",
  },
  {
    when: "Aug 2026",
    text: "Completed the Deloitte Cyber Job Simulation (Forage).",
  },
  {
    when: "Nov 2026",
    text: "Completed Web Development with IBM SkillsBuild.",
  },
  {
    when: "Ongoing",
    text: "Building independent projects in web, voice AI and game development.",
  },
];

export const experienceHighlights = [
  {
    role: "Team Leader & Frontend Developer — Nimza",
    org: "Two-Person Capstone Build · 2026",
    detail:
      "Led team coordination and implemented the Next.js, TypeScript, and Tailwind CSS frontend connected to Supabase.",
  },
  {
    role: "Independent Project Developer",
    org: "Web, Voice AI & 3D Games · Ongoing",
    detail:
      "Built full-stack platforms (EduVista, StayScape), Urdu & browser voice AI assistants (Voxa AI, OfficeVoice), and Panda3D games (Zuno).",
  },
  {
    role: "Cyber Job Simulation Participant",
    org: "Deloitte (via Forage) · Aug 2026",
    detail:
      "Completed practical cybersecurity analysis tasks as part of the Deloitte Forage simulation program.",
  },
];
