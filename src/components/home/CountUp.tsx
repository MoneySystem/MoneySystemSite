"use client";

import { useEffect, useRef } from "react";

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

type CountUpProps = {
  value: number;
  /** Atraso em ms antes de contar (acompanha o roteiro do hero). */
  delay?: number;
  duration?: number;
};

/**
 * O servidor já entrega o valor final (sem JS e com movimento reduzido ele fica assim).
 * Com JS, conta de 0 até o valor com ease-out-expo. Técnica de contador do affectUI, sem a lib.
 */
export function CountUp({ value, delay = 0, duration = 600 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    node.textContent = brl.format(0);
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = t === 1 ? 1 : 1 - 2 ** (-10 * t);
      node.textContent = brl.format(value * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, delay, duration]);

  return (
    <span ref={ref} className="count-up">
      {brl.format(value)}
    </span>
  );
}
