"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

const NAV = [
  { href: "#how", label: "Как это работает" },
  { href: "#formats", label: "Форматы" },
  { href: "#guarantees", label: "Гарантии" },
  { href: "#reviews", label: "Отзывы" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-ink-100)] bg-[color-mix(in_oklab,var(--color-bg-base)_82%,transparent)] backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-[68px] max-w-[var(--container)] items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          className="text-[17px] font-semibold tracking-[-0.015em] text-[var(--color-ink-900)]"
        >
          DELI&nbsp;GAME
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-[10px] px-3 py-2 text-[14px] font-medium text-[var(--color-ink-500)] transition-colors duration-200 hover:text-[var(--color-ink-900)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button
          variant="secondary"
          href="#cta"
          className="h-[40px] px-4 text-[14px]"
        >
          Открыть&nbsp;приложение
        </Button>
      </div>
    </header>
  );
}
