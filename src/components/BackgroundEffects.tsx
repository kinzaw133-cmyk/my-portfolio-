"use client";

const SQUARES = [
  { left: "8%", bottom: "-10%", size: 22, duration: "19s", delay: "-4s" },
  { left: "18%", bottom: "-12%", size: 34, duration: "24s", delay: "-11s" },
  { left: "29%", bottom: "-8%", size: 16, duration: "16s", delay: "-2s" },
  { left: "42%", bottom: "-14%", size: 42, duration: "26s", delay: "-15s" },
  { left: "56%", bottom: "-10%", size: 20, duration: "21s", delay: "-7s" },
  { left: "67%", bottom: "-12%", size: 36, duration: "25s", delay: "-18s" },
  { left: "78%", bottom: "-8%", size: 18, duration: "17s", delay: "-9s" },
  { left: "89%", bottom: "-14%", size: 28, duration: "22s", delay: "-13s" },
  { left: "94%", bottom: "-10%", size: 14, duration: "18s", delay: "-5s" },
];

export function BackgroundEffects() {
  return (
    <>
      <div className="bg-backdrop" aria-hidden="true">
        <div className="bg-backdrop-dark">
          {/* Flowing curved wireframe wave accents matching dark reference */}
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="h-full w-full opacity-30"
          >
            <defs>
              <linearGradient id="darkWaveA" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e64157" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#850dd5" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#415de6" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            {Array.from({ length: 12 }).map((_, i) => {
              const offset = i * 24;
              return (
                <path
                  key={i}
                  d={`M -100 ${180 + offset} Q 360 ${40 + offset * 0.6} 760 ${320 + offset * 0.7} T 1560 ${240 + offset * 0.8}`}
                  fill="none"
                  stroke="url(#darkWaveA)"
                  strokeWidth="1.2"
                />
              );
            })}
            {Array.from({ length: 10 }).map((_, i) => {
              const offset = i * 26;
              return (
                <path
                  key={`b-${i}`}
                  d={`M -80 ${540 + offset * 0.5} Q 420 ${740 - offset * 0.4} 920 ${500 + offset * 0.6} T 1540 ${620 + offset * 0.5}`}
                  fill="none"
                  stroke="url(#darkWaveA)"
                  strokeWidth="1"
                />
              );
            })}
          </svg>
        </div>

        <div className="bg-backdrop-light">
          {/* Soft pastel layered curves matching light reference */}
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="h-full w-full opacity-55"
          >
            <circle cx="180" cy="210" r="340" fill="#f7c8d9" fillOpacity="0.45" />
            <circle cx="1180" cy="240" r="380" fill="#c6e3fa" fillOpacity="0.5" />
            <circle cx="720" cy="680" r="420" fill="#dfd2f7" fillOpacity="0.45" />
            <path
              d="M -80 340 Q 480 120 920 390 T 1560 320"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.4"
              strokeWidth="2"
            />
            <path
              d="M -80 420 Q 520 620 960 440 T 1560 560"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.35"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>

      {/* Receding 3D perspective floor grid */}
      <div className="perspective-grid" aria-hidden="true" />

      {/* Drifting translucent square particles */}
      {SQUARES.map((sq, idx) => (
        <span
          key={idx}
          className="floating-square"
          aria-hidden="true"
          style={{
            left: sq.left,
            bottom: sq.bottom,
            width: sq.size,
            height: sq.size,
            animationDuration: sq.duration,
            animationDelay: sq.delay,
          }}
        />
      ))}
    </>
  );
}
