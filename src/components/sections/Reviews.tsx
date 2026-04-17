"use client";

import { Reveal } from "@/components/ui/reveal";

type Review = {
  quote: string;
  name: string;
  purchase: string;
};

const REVIEWS: Review[] = [
  {
    quote:
      "Брал EA FC 26 в позиции. Всё работает, онлайн, трофеи падают. Разобрались за вечер без моих вопросов.",
    name: "Артём",
    purchase: "EA FC 26 · в позиции",
  },
  {
    quote:
      "Забрал Spider-Man на свой аккаунт. Через пару месяцев дал поиграть брату — игра осталась на месте, никаких сюрпризов.",
    name: "Илья",
    purchase: "Spider-Man 2 · на аккаунт",
  },
  {
    quote:
      "Написал в тг поздно ночью, думал — ответят утром. Ответили через 4 минуты. Оплатил, через 10 минут играл.",
    name: "Рома",
    purchase: "GTA V · в позиции",
  },
  {
    quote:
      "До этого покупал у «серых». Один раз заблокировали аккаунт, второй раз просто пропал менеджер. С DELI уже третья игра.",
    name: "Кирилл",
    purchase: "UFC 5 · в позиции",
  },
  {
    quote: "Купил, запустил, играю. Вопросов нет.",
    name: "Максим",
    purchase: "Black Myth: Wukong · в позиции",
  },
  {
    quote:
      "Боялся, что просто «доступ» это развод. По факту — нормальная схема, работает как описали. Цена адекватная за спокойствие.",
    name: "Денис",
    purchase: "Hogwarts Legacy · в позиции",
  },
];

export function Reviews() {
  const track = [...REVIEWS, ...REVIEWS];

  return (
    <section id="reviews" className="relative overflow-hidden py-[96px] md:py-[128px]">
      <div className="mx-auto max-w-[var(--container)] px-5 md:px-8">
        <Reveal>
          <div className="mb-12 flex items-end justify-between gap-6 md:mb-16">
            <div>
              <div className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
                / отзывы
              </div>
              <h2
                className="text-[clamp(2rem,4.5vw,3.25rem)] font-normal leading-[0.96] tracking-[-0.035em] text-[var(--color-ink-900)] [font-family:var(--font-serif)]"
                style={{ fontVariationSettings: '"opsz" 96, "SOFT" 50' }}
              >
                Говорят клиенты.
              </h2>
            </div>
            <p className="hidden max-w-[320px] text-right text-[13px] leading-[1.5] text-[var(--color-ink-400)] md:block">
              Без скриншотов из фотошопа. Это люди, которые в последний месяц
              покупали у нас игры.
            </p>
          </div>
        </Reveal>
      </div>

      <div
        className="marquee-wrap group relative"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0, black 8%, black 92%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div className="marquee-track flex w-max gap-5 px-5 md:px-8">
          {track.map((r, i) => (
            <ReviewCard key={`${r.name}-${i}`} {...r} />
          ))}
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-[var(--container)] px-5 text-center text-[12px] uppercase tracking-[0.14em] text-[var(--color-ink-400)] [font-family:var(--font-mono)] md:hidden">
        без скриншотов из фотошопа
      </p>
    </section>
  );
}

function ReviewCard({ quote, name, purchase }: Review) {
  return (
    <article className="relative flex h-[290px] w-[360px] flex-shrink-0 flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--color-ink-100)] bg-[var(--color-bg-elevated)] p-7 shadow-[var(--shadow-sm)] transition-[box-shadow,border-color] duration-500 hover:border-[var(--color-accent-200)] hover:shadow-[var(--shadow-md)] md:w-[420px]">
      <span
        aria-hidden
        className="pointer-events-none absolute -top-6 -right-2 text-[12rem] font-normal leading-[0.85] text-[var(--color-ink-100)] [font-family:var(--font-serif)] italic select-none"
        style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
      >
        «
      </span>

      <div className="relative">
        <p className="text-[16px] leading-[1.5] text-[var(--color-ink-800)]">
          {quote}
        </p>
      </div>

      <div className="relative mt-6 flex items-baseline justify-between gap-3 border-t border-[var(--color-ink-100)] pt-4">
        <div className="text-[13px] font-semibold text-[var(--color-ink-900)]">
          {name}
        </div>
        <div className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
          {purchase}
        </div>
      </div>
    </article>
  );
}
