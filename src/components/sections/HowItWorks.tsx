"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";

type Stage = "cart" | "pay" | "success";

const STAGE_META: {
  id: Stage;
  num: string;
  title: string;
  body: string;
}[] = [
  {
    id: "cart",
    num: "01",
    title: "Выбираешь игру и формат",
    body: "Каталог под PS4/PS5. Показываем цену сразу — без «уточним в личке».",
  },
  {
    id: "pay",
    num: "02",
    title: "Платишь через СБП",
    body: "Тинькофф, Сбер, Альфа, ВТБ. Без VPN и без ввода карты вручную.",
  },
  {
    id: "success",
    num: "03",
    title: "Получаешь доступ",
    body: "Инструкция приходит в тот же чат. В среднем через 10–15 минут.",
  },
];

const STATS = [
  { value: "3", unit: "тапа", label: "до оплаты" },
  { value: "10", unit: "минут", label: "до запуска" },
];

const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const CONFETTI = Array.from({ length: 32 }, (_, i) => {
  const angle = (i / 32) * Math.PI * 2 + (rand(i + 1) - 0.5) * 0.9;
  const distance = 140 + rand(i + 2) * 110;
  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance - 60;
  const rot = (rand(i + 3) - 0.5) * 720;
  const delay = rand(i + 4) * 0.14;
  const colors = [
    "#2563eb",
    "#60a5fa",
    "#f59e0b",
    "#10b981",
    "#e11d48",
    "#1d4ed8",
  ];
  const color = colors[i % colors.length];
  const shape = i % 3 === 0 ? "square" : i % 3 === 1 ? "circle" : "bar";
  const size = 5 + Math.floor(rand(i + 5) * 6);
  return { x, y, rot, delay, color, shape, size };
});

export function HowItWorks() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>("cart");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    let triggered = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          triggered = true;
          io.disconnect();
          timers.push(setTimeout(() => setStage("pay"), 1500));
          timers.push(setTimeout(() => setStage("success"), 3000));
          timers.push(setTimeout(() => setCompleted(true), 4300));
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const currentIndex = STAGE_META.findIndex((s) => s.id === stage);

  return (
    <section
      id="how"
      className="relative overflow-hidden py-[96px] md:py-[128px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 900px 460px at 50% 22%, rgba(37,99,235,0.07), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[380px] opacity-40"
      />

      <div className="mx-auto max-w-[var(--container)] px-5 md:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col items-start gap-3 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[560px]">
              <div className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.22em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
                / как это работает
              </div>
              <h2
                className="text-[clamp(2rem,4.5vw,3.25rem)] font-normal leading-[0.96] tracking-[-0.035em] text-[var(--color-ink-900)] [font-family:var(--font-serif)]"
                style={{ fontVariationSettings: '"opsz" 96, "SOFT" 30' }}
              >
                Выбрал, оплатил,
                <br />
                играешь.
              </h2>
            </div>
            <p className="max-w-[340px] text-[15px] leading-[1.55] text-[var(--color-ink-500)] md:text-right">
              Всё — внутри мини-приложения. Без регистрации, без перехода
              в&nbsp;браузер, без кодов на&nbsp;почту.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[400px_1fr] md:gap-16 lg:gap-20">
          <Reveal>
            <div ref={cardRef} className="relative mx-auto w-full max-w-[400px]">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-14 -z-10"
                style={{
                  background:
                    "radial-gradient(circle at 50% 75%, rgba(37,99,235,0.18), transparent 62%)",
                }}
              />

              <div
                className="relative overflow-hidden rounded-[28px] border border-[var(--color-ink-100)] shadow-[var(--shadow-lg)]"
                style={{
                  background:
                    "linear-gradient(180deg, #ffffff 0%, var(--color-bg-elevated) 100%)",
                }}
              >
                <div className="flex items-center justify-between border-b border-[var(--color-ink-100)] bg-white/80 px-4 py-3 backdrop-blur-sm">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-[9px] text-[11px] font-bold tracking-[-0.01em] text-white shadow-[var(--shadow-accent-sm)]"
                      style={{ background: "var(--color-accent-500)" }}
                    >
                      DG
                    </div>
                    <div className="leading-tight">
                      <div className="text-[13.5px] font-semibold text-[var(--color-ink-900)]">
                        DELI GAME
                      </div>
                      <div className="text-[10.5px] uppercase tracking-[0.14em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
                        mini app
                      </div>
                    </div>
                  </div>
                  <StageDots stage={stage} />
                </div>

                <div className="relative h-[480px]">
                  <AnimatePresence>
                    {stage === "cart" && <CartScreen key="cart" />}
                    {stage === "pay" && <PayScreen key="pay" />}
                    {stage === "success" && <SuccessScreen key="success" />}
                  </AnimatePresence>
                </div>
              </div>

            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <ol className="relative space-y-6 md:space-y-8">
              <span
                aria-hidden
                className="absolute left-[10px] top-[14px] bottom-[14px] w-px bg-[var(--color-ink-100)]"
              />
              {STAGE_META.map((s, i) => {
                const isDone = completed ? i <= currentIndex : i < currentIndex;
                const isActive = !completed && i === currentIndex;
                return (
                  <li key={s.id} className="relative grid grid-cols-[auto_1fr] items-start gap-5">
                    <motion.span
                      animate={{
                        background: isActive
                          ? "var(--color-accent-500)"
                          : isDone
                            ? "var(--color-accent-500)"
                            : "var(--color-bg-base)",
                        borderColor: isActive || isDone
                          ? "var(--color-accent-500)"
                          : "var(--color-ink-200)",
                        scale: isActive ? 1.08 : 1,
                      }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-[1] mt-1 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 text-white"
                    >
                      {isDone ? (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
                          <path
                            d="M2 5L4 7L8 3"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <span
                          className="text-[9.5px] font-bold tabular-nums"
                          style={{
                            color: isActive
                              ? "#fff"
                              : "var(--color-ink-400)",
                            fontFamily: "var(--font-mono)",
                          }}
                        >
                          {s.num}
                        </span>
                      )}
                    </motion.span>

                    <div className="pt-[1px]">
                      <motion.h3
                        animate={{
                          color: isActive || isDone
                            ? "var(--color-ink-900)"
                            : "var(--color-ink-500)",
                        }}
                        transition={{ duration: 0.35 }}
                        className="text-[18px] font-semibold leading-[1.3] tracking-[-0.015em] md:text-[19.5px]"
                      >
                        {s.title}
                      </motion.h3>
                      <p className="mt-1.5 max-w-[440px] text-[14.5px] leading-[1.55] text-[var(--color-ink-500)] md:text-[15px]">
                        {s.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t border-[var(--color-ink-100)] pt-6 md:mt-12 md:pt-8">
              {STATS.map((s) => (
                <div key={s.label} className="flex items-baseline gap-1.5">
                  <span className="text-[22px] font-semibold tabular-nums leading-none tracking-[-0.02em] text-[var(--color-ink-900)] [font-family:var(--font-mono)] md:text-[24px]">
                    {s.value}
                  </span>
                  {s.unit && (
                    <span className="text-[13px] font-medium text-[var(--color-ink-700)]">
                      {s.unit}
                    </span>
                  )}
                  <span className="ml-1 text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function StageDots({ stage }: { stage: Stage }) {
  const order: Stage[] = ["cart", "pay", "success"];
  const current = order.indexOf(stage);
  return (
    <div className="flex items-center gap-1.5" aria-hidden>
      {order.map((_, i) => (
        <span
          key={i}
          className="h-1.5 rounded-full transition-all duration-400"
          style={{
            width: i === current ? "16px" : "6px",
            background:
              i <= current
                ? "var(--color-accent-500)"
                : "var(--color-ink-200)",
          }}
        />
      ))}
    </div>
  );
}

function CartScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 flex flex-col gap-4 p-5 md:p-6"
    >
      <div className="flex gap-4">
        <div
          className="relative h-[100px] w-[75px] flex-shrink-0 overflow-hidden rounded-[13px] shadow-[var(--shadow-sm)]"
          style={{ background: "#1e2a58" }}
        >
          <Image
            src="/games/fc26.jpg"
            alt=""
            fill
            sizes="75px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
            PS5 · цифровая
          </div>
          <div className="mt-1 text-[19px] font-semibold leading-[1.15] tracking-[-0.01em] text-[var(--color-ink-900)]">
            EA Sports FC 26
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] text-[var(--color-ink-500)]">
            <span className="text-[var(--color-warning)]">★</span>
            <span className="font-semibold text-[var(--color-ink-700)]">
              4.8
            </span>
            <span className="text-[var(--color-ink-400)]">· 142 отзыва</span>
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-[var(--color-ink-100)]" />

      <div>
        <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
          формат
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.35 }}
            className="relative rounded-[14px] border-2 p-3"
            style={{
              borderColor: "var(--color-accent-500)",
              background: "var(--color-accent-50)",
            }}
          >
            <div className="text-[10.5px] uppercase tracking-[0.14em] text-[var(--color-accent-ink)] [font-family:var(--font-mono)]">
              в позицию
            </div>
            <div className="mt-1 text-[17px] font-semibold tracking-[-0.01em] text-[var(--color-ink-900)]">
              4 990 ₽
            </div>
            <div className="mt-1 text-[11px] text-[var(--color-ink-500)]">
              доступ остаётся
            </div>
            <div
              className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full text-white shadow-[var(--shadow-accent-sm)]"
              style={{ background: "var(--color-accent-500)" }}
              aria-hidden
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path
                  d="M2 5L4 7L8 3"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </motion.div>
          <div className="rounded-[14px] border border-[var(--color-ink-100)] p-3">
            <div className="text-[10.5px] uppercase tracking-[0.14em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
              на аккаунт
            </div>
            <div className="mt-1 text-[17px] font-semibold tracking-[-0.01em] text-[var(--color-ink-700)]">
              12 000 ₽
            </div>
            <div className="mt-1 text-[11px] text-[var(--color-ink-400)]">
              на твой профиль
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1" />

      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: [1, 0.97, 1] }}
        transition={{ delay: 1.0, duration: 0.4, times: [0, 0.5, 1] }}
        className="flex h-[52px] w-full items-center justify-between rounded-[14px] px-5 text-[15px] font-semibold text-white shadow-[var(--shadow-accent-sm)]"
        style={{ background: "var(--color-accent-500)" }}
      >
        <span>Купить · 4 990 ₽</span>
        <span>→</span>
      </motion.div>
    </motion.div>
  );
}

function PayScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6"
    >
      <div className="flex flex-col items-center">
        <div className="text-[11.5px] uppercase tracking-[0.2em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
          оплата · сбп
        </div>
        <div
          className="mt-3 text-[42px] font-normal leading-[1] tracking-[-0.035em] text-[var(--color-ink-900)] tabular-nums [font-family:var(--font-serif)]"
          style={{ fontVariationSettings: '"opsz" 96, "SOFT" 20' }}
        >
          4 990 ₽
        </div>
      </div>

      <div className="relative h-14 w-14">
        <span className="absolute inset-0 rounded-full border-[3px] border-[var(--color-ink-100)]" />
        <span
          className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent"
          style={{ borderTopColor: "var(--color-accent-500)" }}
        />
      </div>

      <div className="text-center">
        <div className="text-[13.5px] font-medium text-[var(--color-ink-700)]">
          Соединение с банком
        </div>
        <div className="mt-1.5 text-[11.5px] uppercase tracking-[0.16em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
          тинькофф · сбер · альфа · втб
        </div>
      </div>

      <div className="mt-2 flex items-center gap-2 rounded-full border border-[var(--color-ink-100)] bg-white px-3.5 py-1.5 text-[11.5px] text-[var(--color-ink-500)]">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M3 6L5 8L9 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        защищённое соединение
      </div>
    </motion.div>
  );
}

function SuccessScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-[42%] h-px w-px"
        aria-hidden
      >
        {CONFETTI.map((p, i) => {
          const isBar = p.shape === "bar";
          const w = isBar ? p.size + 4 : p.size;
          const h = isBar ? Math.max(2, p.size - 2) : p.size;
          return (
            <span
              key={i}
              className="confetti-piece absolute"
              style={{
                left: `-${w / 2}px`,
                top: `-${h / 2}px`,
                width: `${w}px`,
                height: `${h}px`,
                background: p.color,
                borderRadius:
                  p.shape === "square" ? "2px" : p.shape === "bar" ? "1.5px" : "50%",
                ["--cx" as string]: `${p.x}px`,
                ["--cy" as string]: `${p.y}px`,
                ["--cr" as string]: `${p.rot}deg`,
                animationDelay: `${p.delay}s`,
              }}
            />
          );
        })}
      </div>

      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 360,
          damping: 18,
          delay: 0.08,
        }}
        className="relative flex h-[84px] w-[84px] items-center justify-center rounded-full text-white shadow-[var(--shadow-accent)]"
        style={{
          background:
            "linear-gradient(135deg, var(--color-accent-500), var(--color-accent-600))",
        }}
      >
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.42, delay: 0.28 }}
            d="M8 17L14 23L25 11"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.4 }}
        className="text-center"
      >
        <div
          className="text-[22px] font-normal leading-[1.1] tracking-[-0.02em] text-[var(--color-ink-900)] [font-family:var(--font-serif)]"
          style={{ fontVariationSettings: '"opsz" 96, "SOFT" 30' }}
        >
          Доступ отправлен.
        </div>
        <div className="mt-2 text-[13px] text-[var(--color-ink-500)]">
          EA Sports FC 26 · в позиции
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.4 }}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--color-ink-100)] bg-white px-4 py-2 text-[12.5px] font-medium text-[var(--color-ink-600)] shadow-[var(--shadow-sm)]"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-[var(--color-success)] opacity-60" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-[var(--color-success)]" />
        </span>
        можно запускать
      </motion.div>
    </motion.div>
  );
}
