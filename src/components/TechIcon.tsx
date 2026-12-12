import React from "react";

export function TechIcon({ name, iconKey }: { name: string; iconKey: string }) {
  const k = iconKey.toLowerCase();

  if (k === "python") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path
          d="M31.6 6C19.2 6 20 11.4 20 11.4v5.8h11.8v1.8H15.3S7 18.1 7 30.8s7.2 12.2 7.2 12.2h4.3v-5.9s-.2-7.2 7.1-7.2h12.2s6.9.1 6.9-6.6V12.8S45.8 6 31.6 6zm-6.5 3.9a2.2 2.2 0 110 4.4 2.2 2.2 0 010-4.4z"
          fill="#3776AB"
        />
        <path
          d="M32.4 58c12.4 0 11.6-5.4 11.6-5.4v-5.8H32.2V45h16.5S57 45.9 57 33.2 49.8 21 49.8 21h-4.3v5.9s.2 7.2-7.1 7.2H26.2s-6.9-.1-6.9 6.6v10.5S18.2 58 32.4 58zm6.5-3.9a2.2 2.2 0 110-4.4 2.2 2.2 0 010 4.4z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  if (k === "javascript") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <rect x="6" y="6" width="52" height="52" rx="8" fill="#F7DF1E" />
        <text
          x="52"
          y="50"
          textAnchor="end"
          fontSize="26"
          fontWeight="800"
          fontFamily="sans-serif"
          fill="#111111"
        >
          JS
        </text>
      </svg>
    );
  }

  if (k === "typescript") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <rect x="6" y="6" width="52" height="52" rx="8" fill="#3178C6" />
        <text
          x="52"
          y="50"
          textAnchor="end"
          fontSize="26"
          fontWeight="800"
          fontFamily="sans-serif"
          fill="#FFFFFF"
        >
          TS
        </text>
      </svg>
    );
  }

  if (k === "html") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path d="M10 8h44l-4 44-18 6-18-6z" fill="#E34F26" />
        <path d="M32 12h17l-3.3 36.6L32 53z" fill="#EF652A" />
        <path
          d="M20 20h24l-.6 6H26l.6 6h16.2l-1.5 15-9.3 2.8-9.4-2.8-.6-7h6l.3 3.2 3.7 1 3.8-1 .5-5.2H21.2z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (k === "css") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path d="M10 8h44l-4 44-18 6-18-6z" fill="#1572B6" />
        <path d="M32 12h17l-3.3 36.6L32 53z" fill="#33A9DC" />
        <path
          d="M20 20h24l-1 6H29l-.4 5h14l-1.4 16-9.2 2.8-9.3-2.8-.6-7h6l.3 3.2 3.6 1 3.7-1 .5-5H21.4z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (k === "react") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <circle cx="32" cy="32" r="4.5" fill="#61DAFB" />
        <g fill="none" stroke="#61DAFB" strokeWidth="2.6">
          <ellipse cx="32" cy="32" rx="24" ry="9.5" />
          <ellipse cx="32" cy="32" rx="24" ry="9.5" transform="rotate(60 32 32)" />
          <ellipse cx="32" cy="32" rx="24" ry="9.5" transform="rotate(120 32 32)" />
        </g>
      </svg>
    );
  }

  if (k === "nextjs") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <circle cx="32" cy="32" r="25" fill="#111118" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M22 44V20l22 28h-4.8L25.5 30v14H22zm17-24h4v17h-4V20z" fill="#FFFFFF" />
      </svg>
    );
  }

  if (k === "astro") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path
          d="M32 8L49 46l-10-4c-3.5-6-10.5-6-14 0l-10 4L32 8z"
          fill="currentColor"
        />
        <path
          d="M25 46c2.5 5 5.5 8 7 10 2.5-3.2 5-6 7-10-4.2 2.4-9.8 2.4-14 0z"
          fill="#FF5D01"
        />
      </svg>
    );
  }

  if (k === "tailwind") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path
          d="M32 16c-7.5 0-12.2 3.7-14 11 2.8-3.6 6-5 9.8-4.1 2.1.5 3.6 2 5.3 3.7 2.7 2.8 5.9 6 12.9 6 7.5 0 12.2-3.7 14-11-2.8 3.6-6 5-9.8 4.1-2.1-.5-3.6-2-5.3-3.7C42.2 19.2 39 16 32 16zM18 33c-7.5 0-12.2 3.7-14 11 2.8-3.6 6-5 9.8-4.1 2.1.5 3.6 2 5.3 3.7 2.7 2.8 5.9 6 12.9 6 7.5 0 12.2-3.7 14-11-2.8 3.6-6 5-9.8 4.1-2.1-.5-3.6-2-5.3-3.7-2.7-2.8-5.9-6-12.9-6z"
          fill="#06B6D4"
        />
      </svg>
    );
  }

  if (k === "django") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <rect x="6" y="6" width="52" height="52" rx="10" fill="#092E20" />
        <text
          x="32"
          y="41"
          textAnchor="middle"
          fontSize="24"
          fontWeight="800"
          fontFamily="sans-serif"
          fill="#44B78B"
        >
          dj
        </text>
      </svg>
    );
  }

  if (k === "flask") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path
          d="M25 12h14m-11 0v12l-13 24a4 4 0 003.5 6h27a4 4 0 003.5-6L36 24V12"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M19 42h26l-4 10H23z" fill="#12c2e9" fillOpacity="0.55" />
      </svg>
    );
  }

  if (k === "fastapi") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <circle cx="32" cy="32" r="24" fill="#009688" />
        <path d="M35 16L20 35h11l-2 13 15-19H33l2-13z" fill="#FFFFFF" />
      </svg>
    );
  }

  if (k === "nodejs") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <polygon
          points="32,7 54,19.5 54,44.5 32,57 10,44.5 10,19.5"
          fill="#3C873A"
        />
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fontFamily="sans-serif"
          fill="#FFFFFF"
        >
          JS
        </text>
      </svg>
    );
  }

  if (k === "postgresql") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <ellipse cx="32" cy="18" rx="18" ry="8" fill="#336791" />
        <path
          d="M14 18v26c0 4.4 8.1 8 18 8s18-3.6 18-8V18"
          fill="#336791"
          fillOpacity="0.88"
        />
        <ellipse cx="32" cy="18" rx="14" ry="5" fill="#699ECA" />
        <path d="M14 31c0 4.4 8.1 8 18 8s18-3.6 18-8" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" />
      </svg>
    );
  }

  if (k === "tensorflow") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path d="M32 8L10 21v12l12-7v27l10 5V8z" fill="#E25A1C" />
        <path d="M32 8l22 13v12l-12-7v10l7 4v9l-7-4v10l-10 5V8z" fill="#FF6F00" />
      </svg>
    );
  }

  if (k === "pytorch") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path
          d="M44 19.5A17 17 0 1121 20l11-11 4.2 4.2-11 11A11 11 0 1043 32a11 11 0 00-3.2-7.8l4.2-4.7z"
          fill="#EE4C2C"
        />
        <circle cx="42.5" cy="15.5" r="3.2" fill="#EE4C2C" />
      </svg>
    );
  }

  if (k === "sklearn") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <ellipse cx="34" cy="36" rx="18" ry="13" fill="#3499CD" />
        <ellipse cx="26" cy="28" rx="13" ry="10" fill="#F89939" />
      </svg>
    );
  }

  if (k === "voice") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <defs>
          <linearGradient id="voiceGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e64157" />
            <stop offset="50%" stopColor="#850dd5" />
            <stop offset="100%" stopColor="#12c2e9" />
          </linearGradient>
        </defs>
        <rect x="24" y="10" width="16" height="26" rx="8" fill="url(#voiceGrad)" />
        <path
          d="M16 30a16 16 0 0032 0M32 46v8m-9 0h18"
          fill="none"
          stroke="url(#voiceGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (k === "vscode") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path
          d="M46 8L20 33l-9-7-5 3 10 8-10 8 5 3 9-7 26 15 10-5V13L46 8zm-1 13v22L28 32l17-11z"
          fill="#007ACC"
        />
      </svg>
    );
  }

  if (k === "git") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <rect
          x="14"
          y="14"
          width="36"
          height="36"
          rx="6"
          transform="rotate(45 32 32)"
          fill="#F05032"
        />
        <path
          d="M25 19l14 14m-7-7v19"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="26" r="4" fill="#FFFFFF" />
        <circle cx="32" cy="44" r="4" fill="#FFFFFF" />
        <circle cx="40" cy="34" r="4" fill="#FFFFFF" />
      </svg>
    );
  }

  if (k === "github") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M32 8C18.7 8 8 18.8 8 32.1c0 10.7 6.9 19.7 16.4 22.9 1.2.2 1.6-.5 1.6-1.2v-4.2c-6.7 1.5-8.1-3.2-8.1-3.2-1.1-2.8-2.7-3.5-2.7-3.5-2.2-1.5.2-1.5.2-1.5 2.4.2 3.7 2.5 3.7 2.5 2.1 3.7 5.7 2.6 7.1 2 .2-1.6.8-2.6 1.5-3.2-5.3-.6-10.9-2.7-10.9-11.9 0-2.6.9-4.8 2.5-6.5-.2-.6-1.1-3.1.2-6.4 0 0 2-.6 6.6 2.5a22.9 22.9 0 0112 0c4.6-3.1 6.6-2.5 6.6-2.5 1.3 3.3.4 5.8.2 6.4 1.6 1.7 2.5 3.9 2.5 6.5 0 9.2-5.6 11.3-11 11.9.9.8 1.6 2.2 1.6 4.5v6.6c0 .7.4 1.4 1.6 1.2A24.1 24.1 0 0056 32.1C56 18.8 45.3 8 32 8z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (k === "supabase") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path
          d="M35.4 55.6c-1.4 1.8-4.3.8-4.4-1.5l-.5-25.5h22.1c4 0 6.2 4.6 3.7 7.7L35.4 55.6z"
          fill="#3ECF8E"
        />
        <path
          d="M28.6 8.4c1.4-1.8 4.3-.8 4.4 1.5l.3 25.5H11.4c-4 0-6.2-4.6-3.7-7.7L28.6 8.4z"
          fill="#24B47E"
        />
      </svg>
    );
  }

  if (k === "mongodb") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path
          d="M32 7s14 14 14 29c0 10.2-6.3 17.5-12.5 19.6L32 58l-1.5-2.4C24.3 53.5 18 46.2 18 36 18 21 32 7 32 7z"
          fill="#47A248"
        />
        <path d="M32 10v45" stroke="#B8E986" strokeWidth="2" />
      </svg>
    );
  }

  if (k === "sqlite") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <rect x="10" y="10" width="44" height="44" rx="10" fill="#0F80CC" />
        <path
          d="M42 18c-8 4-15 12-18 22 4-5 10-8 16-9-4 5-10 10-16 14"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (k === "vercel") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <polygon points="32,12 56,52 8,52" fill="currentColor" />
      </svg>
    );
  }

  if (k === "figma") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <path d="M23 10h9v15h-9a7.5 7.5 0 010-15z" fill="#F24E1E" />
        <path d="M32 10h9a7.5 7.5 0 010 15h-9V10z" fill="#FF7262" />
        <path d="M23 25h9v15h-9a7.5 7.5 0 010-15z" fill="#A259FF" />
        <circle cx="39.5" cy="32.5" r="7.5" fill="#1ABCFE" />
        <path d="M23 40h9v7.5a7.5 7.5 0 01-9-7.5z" fill="#0ACF83" />
      </svg>
    );
  }

  if (k === "panda3d") {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
        <polygon points="32,8 54,20 54,44 32,56 10,44 10,20" fill="#415de6" fillOpacity="0.22" stroke="#415de6" strokeWidth="2.5" />
        <path d="M32 8v24l22-12M32 32L10 20M32 32v24" stroke="#12c2e9" strokeWidth="2.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-label={name}>
      <circle cx="32" cy="32" r="22" fill="#850dd5" fillOpacity="0.2" stroke="#850dd5" strokeWidth="2.5" />
      <polygon points="32,16 46,42 18,42" fill="#c471ed" />
    </svg>
  );
}
