import { Reveal } from "@/components/ui/reveal";

type Rule = { num: string; title: string; body: string };

const RULES: Rule[] = [
  {
    num: "01",
    title: "Одна позиция. Один клиент.",
    body: "Не продаём одну и ту же игру десятерым сразу. Никогда.",
  },
  {
    num: "02",
    title: "Поддержка после оплаты.",
    body: "Остаёмся на связи. Если что-то пошло не так — разбираемся, а не «напишите завтра».",
  },
  {
    num: "03",
    title: "Цена финальная.",
    body: "Никаких «пополнений аккаунта» и «пролонгации доступа».",
  },
];

export function WhyNotCheapest() {
  return (
    <section className="relative overflow-hidden py-[120px] md:py-[160px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 680px 520px at 12% 86%, rgba(37,99,235,0.09), transparent 66%), radial-gradient(ellipse 540px 320px at 88% 8%, rgba(96,165,250,0.05), transparent 72%)",
        }}
      />
      <div className="mx-auto max-w-[var(--container)] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <div className="mb-4 text-[11.5px] font-medium uppercase tracking-[0.22em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
              / позиция
            </div>
            <h2
              className="text-[clamp(2.25rem,5.2vw,3.75rem)] font-normal leading-[0.96] tracking-[-0.035em] text-[var(--color-ink-900)] [font-family:var(--font-serif)]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 20' }}
            >
              Мы{" "}
              <span
                className="italic text-[var(--color-accent-500)]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 40' }}
              >
                не&nbsp;самые
              </span>
              <br />
              дешёвые.
            </h2>
            <p className="mt-6 max-w-[420px] text-[16.5px] leading-[1.55] text-[var(--color-ink-500)] md:text-[17px]">
              Есть цены ниже наших. За ними обычно стоят три вещи, которых
              у&nbsp;нас нет.
            </p>
            <div className="mt-10 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
              <span className="h-px w-10 bg-[var(--color-ink-200)]" />
              <span>команда DELI</span>
            </div>
          </Reveal>

          <Reveal className="md:col-span-7" delay={0.1}>
            <ol className="divide-y divide-[var(--color-ink-100)] border-y border-[var(--color-ink-100)]">
              {RULES.map((rule) => (
                <li
                  key={rule.num}
                  className="grid grid-cols-[auto_1fr] items-start gap-6 py-6 md:gap-10 md:py-8"
                >
                  <div className="flex items-baseline gap-1.5 pt-1">
                    <span className="text-[11.5px] uppercase tracking-[0.16em] text-[var(--color-ink-300)] [font-family:var(--font-mono)]">
                      №
                    </span>
                    <span className="text-[28px] font-semibold tabular-nums tracking-[-0.01em] text-[var(--color-accent-500)] [font-family:var(--font-mono)]">
                      {rule.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[19px] font-semibold leading-[1.25] tracking-[-0.015em] text-[var(--color-ink-900)] md:text-[21px]">
                      {rule.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.55] text-[var(--color-ink-500)] md:text-[15.5px]">
                      {rule.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-7 text-[16.5px] leading-[1.5] text-[var(--color-ink-700)] md:text-[18px]">
              Из этого и складывается цена.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
