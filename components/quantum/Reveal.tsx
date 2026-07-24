"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* ─── Reveal ────────────────────────────────────────────────── */

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

/**
 * Wraps children in a fade-up reveal triggered by IntersectionObserver.
 * The `q-reveal` + `is-visible` CSS classes in globals.css drive the animation.
 */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.transitionDelay = `${delay}ms`;
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  const Comp = Tag as React.ElementType;

  return (
    <Comp ref={ref as React.Ref<HTMLElement>} className={`q-reveal ${className}`}>
      {children}
    </Comp>
  );
}

/* ─── CountUp ───────────────────────────────────────────────── */

interface CountUpProps {
  end: number;
  duration?: number;
  suffix?: string;
  decimals?: number;
}

/**
 * Animates a number from 0 to `end` when it enters the viewport.
 * Eased with a cubic out curve for a natural feel.
 */
export function CountUp({ end, duration = 1500, suffix = "", decimals = 0 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let started = false;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;

            const startTime = performance.now();

            const tick = (now: number) => {
              const progress = Math.min(1, (now - startTime) / duration);
              const eased = 1 - Math.pow(1 - progress, 3);
              const value = end * eased;

              el.textContent =
                (decimals ? value.toFixed(decimals) : Math.floor(value).toString()) + suffix;

              if (progress < 1) requestAnimationFrame(tick);
            };

            requestAnimationFrame(tick);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [end, duration, suffix, decimals]);

  return (
    <span ref={ref}>
      0{suffix}
    </span>
  );
}
