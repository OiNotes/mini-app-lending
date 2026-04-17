import { Reveal } from "@/components/ui/reveal";
import { PSCircle, PSTriangle } from "@/components/ui/icons";

type Format = {
  id: "position" | "account";
  tag: string;
  title: string;
  sub: string;
  price: string;
  priceNote: string;
  bullets: string[];
  note: string;
  glyph: React.ReactNode;
  recommended?: boolean;
};

const FORMATS: Format[] = [
  {
    id: "position",
    tag: "Экономно",
    title: "В позиции",
    sub: "Играешь со своего аккаунта через наш доступ к игре.",
    price: "от 1 290 ₽",
    priceNote: "за позицию",
    bullets: [
      "Свой аккаунт — свои сохранения",
      "Онлайн и мультиплеер работают",
      "Трофеи остаются у тебя",
    ],
    note: "Подходит для большинства игр. Цена зависит от позиции и очереди.",
    glyph: <PSCircle />,
    recommended: true,
  },
  {
    id: "account",
    tag: "Навсегда",
    title: "На свой аккаунт",
    sub: "Покупаем игру прямо на твой профиль — остаётся навсегда.",
    price: "от 2 990 ₽",
    priceNote: "разово",
    bullets: [
      "Покупка через PS Store, любой регион",
      "Игра остаётся на аккаунте навсегда",
      "Помогаем с пополнением и кодами",
    ],
    note: "Нужна, если хочешь играть офлайн и не зависеть от очереди.",
    glyph: <PSTriangle />,
  },
];

export function PurchaseFormats() {
  return (
    <section id="formats" className="relative py-[96px] md:py-[128px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 720px 380px at 22% 8%, rgba(59,130,246,0.09), transparent 68%), radial-gradient(ellipse 640px 360px at 86% 72%, rgba(37,99,235,0.055), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-[var(--container)] px-5 md:px-8">
        <Reveal>
          <div className="mb-14 flex items-end justify-between gap-6 md:mb-20">
            <div>
              <div className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.22em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
                / форматы
              </div>
              <h2
                className="text-[clamp(2rem,4.5vw,3.25rem)] font-normal leading-[0.96] tracking-[-0.035em] text-[var(--color-ink-900)] [font-family:var(--font-serif)]"
                style={{ fontVariationSettings: '"opsz" 96, "SOFT" 30' }}
              >
                Два формата покупки.
              </h2>
            </div>
            <p className="hidden max-w-[340px] text-right text-[15px] leading-[1.5] text-[var(--color-ink-500)] md:block">
              Выбор зависит от того, сколько готов платить и как хочешь играть.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {FORMATS.map((fmt, i) => (
            <Reveal key={fmt.id} delay={i * 0.08}>
              <FormatCard fmt={fmt} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FormatCard({ fmt }: { fmt: Format }) {
  const isRec = fmt.recommended;
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[22px] border p-7 transition-[box-shadow,border-color] duration-[320ms] md:p-9 ${
        isRec
          ? "border-[var(--color-accent-200)] bg-white shadow-[var(--shadow-accent-sm)] hover:border-[var(--color-accent-400)] hover:shadow-[var(--shadow-accent)]"
          : "border-[var(--color-ink-100)] bg-[var(--color-bg-elevated)] shadow-[var(--shadow-sm)] hover:border-[var(--color-accent-200)] hover:shadow-[var(--shadow-md)]"
      }`}
      style={
        isRec
          ? {
              backgroundImage:
                "linear-gradient(165deg, #ffffff 0%, var(--color-accent-50) 100%)",
            }
          : undefined
      }
    >
      {isRec && (
        <span
          aria-hidden
          className="pointer-events-none absolute -top-px left-8 right-8 h-[2px] rounded-b-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--color-accent-500), transparent)",
          }}
        />
      )}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-50)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-ink)] [font-family:var(--font-mono)]">
          <span className="text-[var(--color-accent-500)]">{fmt.glyph}</span>
          {fmt.tag}
        </div>
        {isRec && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent-200)] bg-white/80 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-ink)] [font-family:var(--font-mono)] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-500)]" />
            рекомендуем
          </span>
        )}
      </div>

      <h3
        className="mt-7 text-[clamp(2rem,3.5vw,2.75rem)] font-normal leading-[1] tracking-[-0.03em] text-[var(--color-ink-900)] [font-family:var(--font-serif)]"
        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 30' }}
      >
        {fmt.title}
      </h3>

      <p className="mt-3 max-w-[440px] text-[16px] leading-[1.5] text-[var(--color-ink-600)]">
        {fmt.sub}
      </p>

      <div className="mt-8 flex items-baseline gap-2">
        <span className="text-[28px] font-semibold leading-none tracking-[-0.02em] text-[var(--color-ink-900)] [font-family:var(--font-mono)] tabular-nums">
          {fmt.price}
        </span>
        <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
          {fmt.priceNote}
        </span>
      </div>

      <div className="my-7 h-px w-full bg-[var(--color-ink-100)]" />

      <ul className="space-y-3">
        {fmt.bullets.map((b) => (
          <li
            key={b}
            className="flex items-start gap-3 text-[15.5px] leading-[1.5] text-[var(--color-ink-800)]"
          >
            <span
              aria-hidden
              className="mt-[9px] h-[3px] w-3.5 flex-shrink-0 rounded-sm bg-[var(--color-accent-500)]"
            />
            {b}
          </li>
        ))}
      </ul>

      <p className="mt-8 text-[13px] leading-[1.55] text-[var(--color-ink-400)]">
        {fmt.note}
      </p>
    </article>
  );
}
