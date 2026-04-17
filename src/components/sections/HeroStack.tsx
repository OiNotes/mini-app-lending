"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { PSTriangle, PSCircle, PSCross, PSSquare } from "@/components/ui/icons";

type Cover = {
  title: string;
  platform: string;
  src: string;
  tint: string;
  rotate: number;
  offsetX: number;
  offsetY: number;
  depth: number;
  scale: number;
  z: number;
};

const COVERS: Cover[] = [
  {
    title: "Last of Us II",
    platform: "PS4 · PS5",
    src: "/games/tlou2.jpg",
    tint: "#7a2a1d",
    rotate: -14,
    offsetX: -330,
    offsetY: 90,
    depth: 0.3,
    scale: 0.8,
    z: 1,
  },
  {
    title: "Spider‑Man 2",
    platform: "PS5",
    src: "/games/spiderman2.jpg",
    tint: "#0f3d7f",
    rotate: -6,
    offsetX: -170,
    offsetY: -10,
    depth: 0.5,
    scale: 0.92,
    z: 3,
  },
  {
    title: "EA FC 26",
    platform: "PS5",
    src: "/games/fc26.jpg",
    tint: "#1e2a58",
    rotate: 0,
    offsetX: 0,
    offsetY: -46,
    depth: 1,
    scale: 1.24,
    z: 5,
  },
  {
    title: "GTA V",
    platform: "PS4 · PS5",
    src: "/games/gta5.jpg",
    tint: "#f0a25f",
    rotate: 6,
    offsetX: 170,
    offsetY: -10,
    depth: 0.5,
    scale: 0.92,
    z: 4,
  },
  {
    title: "UFC 5",
    platform: "PS5",
    src: "/games/ufc5.jpg",
    tint: "#1c2d49",
    rotate: 14,
    offsetX: 330,
    offsetY: 90,
    depth: 0.3,
    scale: 0.8,
    z: 2,
  },
];

export function HeroStack() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let frameId = 0;
    let targetDx = 0;
    let targetDy = 0;
    let currentDx = 0;
    let currentDy = 0;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      targetDx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
      targetDy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
    };
    const onLeave = () => {
      targetDx = 0;
      targetDy = 0;
    };

    const tick = () => {
      currentDx += (targetDx - currentDx) * 0.07;
      currentDy += (targetDy - currentDy) * 0.07;

      el.querySelectorAll<HTMLElement>("[data-depth]").forEach((cover) => {
        const depth = Number(cover.dataset.depth) || 0.5;
        const baseRot = Number(cover.dataset.baseRot) || 0;
        const baseScale = Number(cover.dataset.baseScale) || 1;
        const baseX = Number(cover.dataset.baseX) || 0;
        const baseY = Number(cover.dataset.baseY) || 0;
        const tx = baseX + currentDx * 34 * depth;
        const ty = baseY + Math.max(0, currentDy) * 10 * depth;
        const rx = -currentDy * 7 * depth;
        const ry = currentDx * 7 * depth + baseRot;
        cover.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) scale(${baseScale})`;
      });

      frameId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mt-16 flex justify-center md:mt-24"
      style={{ perspective: "1600px" }}
      aria-hidden="true"
    >
      <div className="relative h-[280px] w-full max-w-[960px] sm:h-[320px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
          <PSTriangle
            width={16}
            height={16}
            className="absolute left-[7%] top-[14%] text-[var(--color-accent-500)]"
            style={{ opacity: 0.3 }}
          />
          <PSCircle
            width={14}
            height={14}
            className="absolute right-[8%] top-[12%] text-[var(--color-accent-500)]"
            style={{ opacity: 0.28 }}
          />
          <PSCross
            width={16}
            height={16}
            className="absolute left-[10%] bottom-[18%] text-[var(--color-accent-500)]"
            style={{ opacity: 0.3 }}
          />
          <PSSquare
            width={14}
            height={14}
            className="absolute right-[9%] bottom-[22%] text-[var(--color-accent-500)]"
            style={{ opacity: 0.28 }}
          />
        </div>

        {COVERS.map((cover, i) => (
          <div
            key={cover.title}
            data-depth={cover.depth}
            data-base-rot={cover.rotate}
            data-base-scale={cover.scale}
            data-base-x={cover.offsetX}
            data-base-y={cover.offsetY}
            className="absolute left-1/2 top-1/2 h-[240px] w-[180px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[18px] sm:h-[280px] sm:w-[208px]"
            style={{
              background: cover.tint,
              boxShadow:
                "0 32px 60px -22px rgba(15,23,42,0.45), 0 0 0 1px rgba(15,23,42,0.08), inset 0 1px 0 rgba(255,255,255,0.24)",
              zIndex: cover.z,
              transform: `translate3d(${cover.offsetX}px, ${cover.offsetY}px, 0) rotate(${cover.rotate}deg) scale(${cover.scale})`,
              transition: "transform 600ms cubic-bezier(0.22,1,0.36,1)",
              willChange: "transform",
            }}
          >
            <Image
              src={cover.src}
              alt=""
              fill
              priority={i === 2}
              loading={i === 2 ? "eager" : "lazy"}
              sizes="(max-width: 640px) 180px, 208px"
              draggable={false}
              className="select-none object-cover"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 22%, transparent 55%, rgba(0,0,0,0.78) 100%)",
              }}
            />
            <div className="relative flex h-full flex-col justify-between p-4">
              <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/75 [font-family:var(--font-mono)]">
                {cover.platform}
              </div>
              <div>
                <div className="text-[19px] font-semibold leading-[0.94] tracking-[-0.02em] text-white sm:text-[22px]">
                  {cover.title}
                </div>
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
