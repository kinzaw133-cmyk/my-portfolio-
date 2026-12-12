"use client";

import { useEffect, useState } from "react";
import { me } from "@/lib/data";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1350);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div id="preloader" aria-hidden="true">
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-1 text-xl font-medium tracking-wide">
          <span className="opacity-70">&lt;</span>
          <span className="logo-signature text-3xl">{me.brand}</span>
          <span className="opacity-70">/&gt;</span>
        </div>
        <div className="h-[2px] w-28 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full w-full animate-pulse"
            style={{ backgroundImage: "var(--underline-gradient)" }}
          />
        </div>
      </div>
    </div>
  );
}
