"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  format?: (n: number) => string;
  className?: string;
};

export function Counter({
  to,
  duration = 1200,
  suffix = "",
  prefix = "",
  format,
  className,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setValue(to);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();

        const start = performance.now();
        const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

        let frame = 0;
        const tick = (now: number) => {
          const elapsed = now - start;
          const t = Math.min(elapsed / duration, 1);
          const v = Math.round(to * easeOut(t));
          setValue(v);
          if (t < 1) {
            frame = requestAnimationFrame(tick);
          } else {
            // force final value — avoid easing rounding dropping last frame
            setValue(to);
          }
        };
        frame = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(frame);
      },
      { threshold: 0.4 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  const display = format ? format(value) : value.toLocaleString("ru-RU");

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
