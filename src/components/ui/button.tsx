"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

type ButtonProps = Omit<HTMLMotionProps<"a">, "children"> & {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

const base =
  "group relative inline-flex items-center justify-center gap-2 select-none whitespace-nowrap rounded-[12px] h-[52px] px-6 text-[15px] font-semibold tracking-[-0.005em] will-change-transform";

const styles: Record<Variant, string> = {
  primary:
    "text-[var(--color-bg-base)] bg-[var(--color-ink-900)] shadow-[var(--shadow-sm)]",
  secondary:
    "text-[var(--color-ink-900)] bg-[var(--color-bg-elevated)] border border-[var(--color-ink-100)]",
  ghost:
    "text-[var(--color-ink-700)] bg-transparent",
};

export const Button = forwardRef<HTMLAnchorElement, ButtonProps>(
  ({ variant = "primary", className, children, ...props }, ref) => (
    <motion.a
      ref={ref}
      className={cn(base, styles[variant], className)}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 28, mass: 0.8 }}
      {...props}
    >
      {variant === "primary" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[12px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ boxShadow: "var(--shadow-accent)" }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.a>
  ),
);
Button.displayName = "Button";
