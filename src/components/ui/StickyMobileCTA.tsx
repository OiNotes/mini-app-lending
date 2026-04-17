"use client";

import { useEffect, useState } from "react";

export function StickyMobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finalEl = document.getElementById("cta");

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        const pastHero = y > 420;

        let overlapFinal = false;
        if (finalEl) {
          const rect = finalEl.getBoundingClientRect();
          overlapFinal = rect.top < window.innerHeight * 0.8;
        }

        setShow(pastHero && !overlapFinal);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-ink-100)] bg-[color-mix(in_oklab,var(--color-bg-elevated)_92%,transparent)] p-3 shadow-[0_-10px_28px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-transform duration-[320ms] md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ transitionTimingFunction: "var(--spring-soft)" }}
    >
      <a
        href="#cta"
        className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[12px] bg-[var(--color-accent-500)] text-[16px] font-semibold text-white shadow-[var(--shadow-accent-sm)] active:scale-[0.98]"
        style={{ transition: "transform 120ms ease-out" }}
      >
        Открыть приложение
        <span aria-hidden>→</span>
      </a>
    </div>
  );
}
