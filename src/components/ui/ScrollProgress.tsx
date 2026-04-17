"use client";

import { useEffect, useRef, useState } from "react";

export function ScrollProgress() {
  const [pct, setPct] = useState(0);
  const rafRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const h = document.documentElement;
        const total = h.scrollHeight - h.clientHeight;
        const p = total > 0 ? (h.scrollTop / total) * 100 : 0;
        setPct(Math.round(p));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
      <div className="relative h-40 w-px bg-[var(--color-ink-100)]">
        <div
          className="absolute left-0 top-0 w-px bg-[var(--color-ink-900)] will-change-transform"
          style={{
            height: `${pct}%`,
            transition: "height 80ms linear",
          }}
        />
      </div>
      <span
        className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-ink-400)] [font-family:var(--font-mono)] tabular-nums"
        style={{ minWidth: "3ch", textAlign: "center" }}
      >
        {String(pct).padStart(2, "0")}%
      </span>
    </div>
  );
}
