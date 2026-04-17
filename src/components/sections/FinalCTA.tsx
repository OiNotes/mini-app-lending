"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, PSTriangle, PSCircle, PSCross, PSSquare } from "@/components/ui/icons";

export function FinalCTA() {
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = linkRef.current;
    if (!el) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const strength = 0.1;
    const radius = 180;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > radius) {
        el.style.transform = "translate3d(0,0,0)";
        return;
      }
      el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
    };
    const onLeave = () => {
      el.style.transform = "translate3d(0,0,0)";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      id="cta"
      className="relative flex min-h-[78vh] items-center justify-center overflow-hidden py-[120px] md:py-[160px]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 aura-blue" />
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-50" />

      <div className="relative z-10 mx-auto w-full max-w-[var(--container)] px-5 md:px-8">
        <div className="mb-10 flex items-center justify-center gap-3 text-[11.5px] font-medium uppercase tracking-[0.22em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
          <span className="h-px w-10 bg-[var(--color-ink-200)]" />
          <span>один шаг</span>
          <span className="h-px w-10 bg-[var(--color-ink-200)]" />
        </div>

        <h2
          className="text-center text-[clamp(2.75rem,8vw,6rem)] font-normal leading-[0.95] tracking-[-0.045em] text-[var(--color-ink-900)] [font-family:var(--font-serif)]"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 20' }}
        >
          Открой{" "}
          <span
            className="italic text-[var(--color-accent-500)]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 40' }}
          >
            приложение
          </span>
          <span>.</span>
        </h2>

        <p className="mx-auto mt-8 max-w-[520px] text-center text-[17px] leading-[1.55] text-[var(--color-ink-500)]">
          В любом из четырёх: Telegram, VK, MAX или на сайте. Расскажем, как
          купить игру в твоём случае.
        </p>

        <div className="mt-14 flex flex-col items-center gap-6">
          <a
            ref={linkRef}
            href="https://t.me/DeliGameApp_bot?startapp"
            className="group inline-flex h-[64px] items-center gap-3 rounded-[14px] bg-[var(--color-accent-500)] px-9 text-[17px] font-semibold text-white shadow-[var(--shadow-accent)] will-change-transform hover:shadow-[0_20px_56px_rgba(37,99,235,0.45)]"
            style={{
              transition:
                "transform 300ms var(--spring-soft), box-shadow 300ms ease",
            }}
          >
            <span className="inline-flex items-center gap-2.5">
              Открыть приложение
              <ArrowRight />
            </span>
          </a>

          <div className="flex items-center gap-3 text-[11.5px] uppercase tracking-[0.22em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
            <PSTriangle className="text-[var(--color-accent-400)]" />
            <span>telegram</span>
            <PSCircle className="text-[var(--color-accent-400)]" />
            <span>vk</span>
            <PSCross className="text-[var(--color-accent-400)]" />
            <span>max</span>
            <PSSquare className="text-[var(--color-accent-400)]" />
            <span>web</span>
          </div>

          <div className="text-[11.5px] uppercase tracking-[0.2em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
            отвечаем без&nbsp;выходных
          </div>
        </div>
      </div>
    </section>
  );
}
