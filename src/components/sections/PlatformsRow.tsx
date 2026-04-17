import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import {
  TelegramIcon,
  VKIcon,
  MaxIcon,
  GlobeIcon,
} from "@/components/ui/icons";

type Platform = {
  name: string;
  tag: string;
  sub: string;
  cta: string;
  href: string;
  icon: ReactNode;
  accent: string;
};

const TELEGRAM: Platform = {
  name: "Telegram",
  tag: "Основной",
  sub: "Каталог, оплата, выдача — в одном мини-приложении.",
  cta: "Открыть приложение",
  href: "https://t.me/DeliGameApp_bot?startapp",
  icon: <TelegramIcon width={28} height={28} />,
  accent: "#2aabee",
};

const SECONDARY: Platform[] = [
  {
    name: "VK",
    tag: "Mini App",
    sub: "Нативно внутри ВКонтакте.",
    cta: "Открыть",
    href: "https://vk.com/app54499559_-183826190",
    icon: <VKIcon width={22} height={22} />,
    accent: "#0077ff",
  },
  {
    name: "MAX",
    tag: "Mini App",
    sub: "То же приложение, но в MAX.",
    cta: "Открыть",
    href: "https://max.ru/DeliGameApp_bot?startapp",
    icon: <MaxIcon width={22} height={22} />,
    accent: "#2563eb",
  },
  {
    name: "На сайте",
    tag: "Web App",
    sub: "Без регистрации, прямо в браузере.",
    cta: "Открыть",
    href: "https://24deligame.ru",
    icon: <GlobeIcon width={22} height={22} />,
    accent: "#64748b",
  },
];

export function PlatformsRow() {
  return (
    <section className="relative py-[96px] md:py-[128px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 780px 420px at 78% 12%, rgba(37,99,235,0.08), transparent 65%), radial-gradient(ellipse 520px 320px at 10% 88%, rgba(96,165,250,0.06), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-[var(--container)] px-5 md:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col items-start gap-3 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[620px]">
              <div className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.22em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
                / приложения
              </div>
              <h2
                className="text-[clamp(2rem,4.5vw,3.25rem)] font-normal leading-[0.96] tracking-[-0.035em] text-[var(--color-ink-900)] [font-family:var(--font-serif)]"
                style={{ fontVariationSettings: '"opsz" 96, "SOFT" 30' }}
              >
                Одно приложение,
                <br />
                четыре&nbsp;входа.
              </h2>
            </div>
            <p className="max-w-[360px] text-[15px] leading-[1.55] text-[var(--color-ink-500)] md:text-right">
              Каталог, оплата и поддержка одинаковые в любой точке входа.
              Выбирай, где удобнее.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="lg:col-span-7">
            <PlatformPrimary {...TELEGRAM} />
          </Reveal>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {SECONDARY.map((p, i) => (
              <Reveal key={p.name} delay={0.08 + i * 0.05} className="flex-1">
                <PlatformSecondary {...p} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlatformPrimary({ name, tag, sub, cta, href, icon, accent }: Platform) {
  return (
    <a
      href={href}
      className="group relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-[22px] border border-[var(--color-accent-200)] p-8 shadow-[var(--shadow-accent-sm)] transition-[box-shadow,border-color] duration-[300ms] hover:border-[var(--color-accent-400)] hover:shadow-[var(--shadow-accent)] md:p-10"
      style={{
        transitionTimingFunction: "var(--spring-soft)",
        background:
          "linear-gradient(140deg, #ffffff 0%, var(--color-accent-50) 55%, var(--color-accent-100) 100%)",
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-28 -right-24 h-72 w-72 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.4), transparent 70%)",
        }}
      />

      <div className="relative flex items-start">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-[14px] shadow-[var(--shadow-accent-sm)]"
          style={{
            background: "var(--color-accent-500)",
            color: "#ffffff",
          }}
        >
          {icon}
        </div>
      </div>

      <div className="relative">
        <h3
          className="text-[clamp(2.25rem,3.8vw,3rem)] font-normal leading-[1] tracking-[-0.03em] text-[var(--color-ink-900)] [font-family:var(--font-serif)]"
          style={{ fontVariationSettings: '"opsz" 96, "SOFT" 30' }}
        >
          {name}
        </h3>
        <p className="mt-4 max-w-[460px] text-[16px] leading-[1.55] text-[var(--color-ink-600)]">
          {sub}
        </p>

        {/* Primary button — accent by default */}
        <div className="mt-7 inline-flex h-[52px] items-center gap-2.5 rounded-[12px] bg-[var(--color-accent-500)] px-6 text-[15px] font-semibold text-white shadow-[var(--shadow-accent-sm)] transition-[box-shadow,background] duration-[250ms] group-hover:shadow-[var(--shadow-accent)]">
          {cta}
          <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
        </div>
      </div>
    </a>
  );
}

function PlatformSecondary({ name, tag, sub, cta, href, icon, accent }: Platform) {
  return (
    <a
      href={href}
      className="group relative flex h-full items-center gap-4 overflow-hidden rounded-[18px] border border-[var(--color-ink-100)] bg-[var(--color-bg-elevated)] p-5 shadow-[var(--shadow-sm)] transition-[box-shadow,border-color] duration-[280ms] hover:border-[var(--color-accent-200)] hover:shadow-[var(--shadow-md)]"
      style={{ transitionTimingFunction: "var(--spring-soft)" }}
    >
      <div
        className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[12px] transition-colors duration-200"
        style={{
          background: `color-mix(in oklab, ${accent} 10%, var(--color-bg-elevated))`,
          color: accent,
        }}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-[16px] font-semibold tracking-[-0.01em] text-[var(--color-ink-900)]">
              {name}
            </span>
            <span className="text-[10.5px] font-medium uppercase tracking-[0.15em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
              {tag}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 whitespace-nowrap text-[12.5px] font-semibold text-[var(--color-ink-500)] transition-colors duration-200 group-hover:text-[var(--color-accent-500)]">
            {cta}
            <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
          </span>
        </div>
        <div className="mt-1 text-[13px] leading-[1.4] text-[var(--color-ink-400)]">
          {sub}
        </div>
      </div>
    </a>
  );
}
