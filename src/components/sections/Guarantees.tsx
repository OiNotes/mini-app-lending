import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/Counter";

export function Guarantees() {
  return (
    <section
      id="guarantees"
      className="relative overflow-hidden bg-[var(--color-bg-surface-2)] py-[96px] md:py-[128px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0"
        style={{
          background:
            "radial-gradient(ellipse 900px 460px at 50% 0%, rgba(37,99,235,0.10), transparent 65%)",
        }}
      />
      <div className="relative mx-auto max-w-[var(--container)] px-5 md:px-8">
        <Reveal>
          <div className="mx-auto mb-14 max-w-[760px] text-center md:mb-20">
            <div className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.22em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
              / гарантии
            </div>
            <h2
              className="text-[clamp(2rem,4.5vw,3.25rem)] font-normal leading-[1] tracking-[-0.035em] text-[var(--color-ink-900)] [font-family:var(--font-serif)]"
              style={{ fontVariationSettings: '"opsz" 96, "SOFT" 30' }}
            >
              Если что-то пошло{" "}
              <span
                className="italic text-[var(--color-accent-500)]"
                style={{ fontVariationSettings: '"opsz" 96, "SOFT" 100' }}
              >
                не&nbsp;так
              </span>
              .
            </h2>
            <p className="mx-auto mt-6 max-w-[540px] text-[16.5px] leading-[1.55] text-[var(--color-ink-600)]">
              После оплаты мы остаёмся на связи. Если доступ пропал —
              восстанавливаем. Если восстановить не получается — меняем позицию
              или возвращаем деньги. Любой спорный случай — по регламенту, а
              не «напишите завтра».
            </p>
          </div>
        </Reveal>

        <div className="mx-auto grid max-w-[840px] grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          <Reveal delay={0.06}>
            <StatBlock
              value={
                <>
                  <Counter to={24} />
                  <span className="text-[var(--color-ink-300)]">/</span>
                  <Counter to={7} />
                </>
              }
              label="Поддержка в Telegram, без перерывов и выходных."
            />
          </Reveal>

          <Reveal delay={0.14}>
            <StatBlock
              featured
              value={
                <>
                  <span className="mr-2 align-middle text-[0.4em] font-medium uppercase tracking-[0.1em] text-white/70">
                    до
                  </span>
                  <Counter to={72} />
                  <span className="text-white/80">ч</span>
                </>
              }
              label="Срок, за который закрываем любой спорный вопрос."
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function StatBlock({
  value,
  label,
  featured = false,
}: {
  value: React.ReactNode;
  label: string;
  featured?: boolean;
}) {
  if (featured) {
    return (
      <div
        className="relative overflow-hidden rounded-[20px] p-7 shadow-[var(--shadow-accent)] md:p-9"
        style={{
          background:
            "linear-gradient(150deg, var(--color-accent-600) 0%, var(--color-accent-500) 100%)",
        }}
      >
        <div className="relative flex items-baseline whitespace-nowrap text-[clamp(2.5rem,4.6vw,3.75rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-white [font-family:var(--font-mono)] tabular-nums">
          {value}
        </div>
        <p className="relative mt-5 text-[14.5px] leading-[1.5] text-white/80">
          {label}
        </p>
      </div>
    );
  }
  return (
    <div className="relative overflow-hidden rounded-[20px] border border-[var(--color-ink-100)] bg-[var(--color-bg-elevated)] p-7 shadow-[var(--shadow-sm)] md:p-9">
      <div className="flex items-baseline whitespace-nowrap text-[clamp(2.5rem,4.6vw,3.75rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-[var(--color-ink-900)] [font-family:var(--font-mono)] tabular-nums">
        {value}
      </div>
      <p className="mt-5 text-[14.5px] leading-[1.5] text-[var(--color-ink-500)]">
        {label}
      </p>
    </div>
  );
}
