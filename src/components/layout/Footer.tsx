export function Footer() {
  return (
    <footer className="border-t border-[var(--color-ink-100)] py-14 md:py-16">
      <div className="mx-auto max-w-[var(--container)] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="text-[17px] font-semibold tracking-[-0.015em] text-[var(--color-ink-900)]">
              DELI&nbsp;GAME
            </div>
            <p className="mt-3 max-w-[340px] text-[14px] leading-[1.55] text-[var(--color-ink-500)]">
              PlayStation в России — без VPN, без потери аккаунта, с живой
              поддержкой.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 md:col-span-7 md:gap-8">
            <FooterColumn
              title="Сервис"
              links={[
                { label: "Как это работает", href: "#how" },
                { label: "Форматы", href: "#formats" },
                { label: "Гарантии", href: "#guarantees" },
              ]}
            />
            <FooterColumn
              title="Приложения"
              links={[
                { label: "Telegram", href: "https://t.me/DeliGameApp_bot?startapp" },
                { label: "VK", href: "https://vk.com/app54499559_-183826190" },
                { label: "MAX", href: "https://max.ru/DeliGameApp_bot?startapp" },
                { label: "На сайте", href: "https://24deligame.ru" },
              ]}
            />
            <FooterColumn
              title="Юридическое"
              links={[
                { label: "Публичная оферта", href: "/oferta" },
                { label: "Политика возвратов", href: "/returns" },
                { label: "Персональные данные", href: "/privacy" },
              ]}
            />
          </div>
        </div>

        <div className="mt-16 border-t border-[var(--color-ink-100)] pt-8">
          <div className="max-w-[680px] text-[11px] leading-[1.6] text-[var(--color-ink-300)] [font-family:var(--font-mono)]">
            © 2026 DELI&nbsp;GAME · не является официальным представителем Sony
            Interactive Entertainment · PlayStation — торговая марка SIE
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-ink-400)] [font-family:var(--font-mono)]">
        {title}
      </div>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-[14px] text-[var(--color-ink-700)] transition-colors duration-200 hover:text-[var(--color-ink-900)]"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
