"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { HeroStack } from "./HeroStack";
import { PSTriangle, ArrowRight } from "@/components/ui/icons";

const BEAMS: { d: string; delay: number; accent?: boolean }[] = [
  { d: "M -3 40 L 48 72", delay: 1.0, accent: true },
  { d: "M 103 40 L 52 72", delay: 1.05, accent: true },
  { d: "M -3 94 L 46 74", delay: 1.15 },
  { d: "M 103 94 L 54 74", delay: 1.2 },
  { d: "M 18 -3 L 48 70", delay: 1.3 },
  { d: "M 82 -3 L 52 70", delay: 1.35 },
  { d: "M 50 -3 L 50 70", delay: 1.4, accent: true },
];

function HeroBeams() {
  const reduce = useReducedMotion();
  return (
    <svg
      aria-hidden
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      style={{
        maskImage:
          "radial-gradient(ellipse 65% 50% at 50% 74%, black 35%, rgba(0,0,0,0.55) 75%, transparent 98%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 65% 50% at 50% 74%, black 35%, rgba(0,0,0,0.55) 75%, transparent 98%)",
      }}
    >
      {BEAMS.map((b, i) => (
        <motion.path
          key={i}
          d={b.d}
          pathLength={1}
          stroke={
            b.accent
              ? "var(--color-accent-500)"
              : "var(--color-ink-400)"
          }
          strokeWidth="0.18"
          strokeLinecap="round"
          fill="none"
          initial={
            reduce
              ? { pathLength: 1, opacity: b.accent ? 0.75 : 0.45 }
              : { pathLength: 0, opacity: 0 }
          }
          animate={{ pathLength: 1, opacity: b.accent ? 0.75 : 0.45 }}
          transition={
            reduce
              ? { duration: 0 }
              : {
                  pathLength: {
                    duration: 1.3,
                    delay: b.delay,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: { duration: 0.45, delay: b.delay },
                }
          }
        />
      ))}
    </svg>
  );
}

const letter: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const wrap = (stagger: number, delay: number): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

function SplitText({
  text,
  stagger = 0.04,
  delay = 0,
  className,
}: {
  text: string;
  stagger?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.span
      className={className}
      style={{ display: "inline-block" }}
      initial="hidden"
      animate="visible"
      variants={wrap(stagger, delay)}
      aria-label={text}
    >
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          variants={letter}
          aria-hidden
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[56px] pb-[72px] md:pt-[72px] md:pb-[96px]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 aura-blue" />
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-80" />
      <HeroBeams />

      <div className="relative z-10 mx-auto max-w-[var(--container-wide)] px-5 md:px-8">
        <Reveal>
          <div className="mb-8 flex items-center justify-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-ink-400)] [font-family:var(--font-mono)] md:mb-10">
            <span className="h-px w-6 bg-[var(--color-ink-200)]" />
            <PSTriangle className="text-[var(--color-accent-500)]" />
            <span>PS4&nbsp;·&nbsp;PS5</span>
            <span className="h-px w-6 bg-[var(--color-ink-200)]" />
          </div>
        </Reveal>

        <div className="mx-auto max-w-[920px] text-center">
          <h1
            className="text-[clamp(2.875rem,7.6vw,5.5rem)] font-normal leading-[0.94] tracking-[-0.048em] text-[var(--color-ink-900)] [font-family:var(--font-serif)]"
            style={{ fontVariationSettings: '"opsz" 144, "wght" 620, "SOFT" 30' }}
          >
            <span className="block">
              <SplitText text="DELI GAME" delay={0.1} stagger={0.05} />
            </span>

            <span className="mt-1 block md:mt-2">
              <SplitText
                text="Игры "
                delay={0.9}
                stagger={0.05}
                className="text-[var(--color-ink-800)]"
              />
              <motion.span
                initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.85,
                  delay: 1.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block italic text-[var(--color-accent-500)]"
                style={{
                  fontVariationSettings:
                    '"opsz" 144, "wght" 620, "SOFT" 90',
                }}
              >
                без&nbsp;риска
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-[540px] text-[16.5px] leading-[1.55] text-[var(--color-ink-600)] md:text-[18px]"
          >
            Игры для PS4 и PS5. Без VPN, без потери аккаунта, с поддержкой —
            прямо в Telegram, VK, MAX или на сайте.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex justify-center"
          >
            <Button
              href="#cta"
              variant="primary"
              className="h-[58px] w-full max-w-[320px] px-7 text-[16px] shadow-[var(--shadow-accent)] sm:w-auto sm:min-w-[260px]"
            >
              Открыть приложение
              <ArrowRight />
            </Button>
          </motion.div>
        </div>

        <Reveal delay={0.1}>
          <HeroStack />
        </Reveal>
      </div>
    </section>
  );
}
