"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function SaleStoryMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const desktop = matchMedia("(min-width: 1024px) and (min-height: 600px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let stop = () => {};

    function setup() {
      stop();
      if (!section || reduced.matches) return;

      if (!desktop.matches) {
        const observer = new IntersectionObserver((entries) => {
          for (const { target, isIntersecting } of entries) {
            if (!isIntersecting) continue;
            target.setAttribute("data-entered", "");
            observer.unobserve(target);
          }
        }, { threshold: 0.25 });
        section.querySelectorAll(".flow-record").forEach((record) => observer.observe(record));
        stop = () => {
          observer.disconnect();
          section.querySelectorAll("[data-entered]").forEach((record) => record.removeAttribute("data-entered"));
        };
        return;
      }

      const sticky = section.querySelector<HTMLElement>(".home-flow__sticky");
      if (!sticky) return;
      section.dataset.enhanced = "";
      let frame = 0;
      let progress = 0;
      let target = 0;
      let top = 0;
      let distance = 1;

      function render() {
        if (!section) return;
        const index = Math.min(4, Math.floor(progress * 5));
        section.style.setProperty("--p", progress.toFixed(4));
        section.dataset.step = String(index + 1);
        section.dataset.phase = progress * 5 - index >= 0.5 ? "complete" : "initial";
      }

      function tick() {
        const difference = target - progress;
        progress = Math.abs(difference) < 0.0005 ? target : progress + difference * 0.15;
        render();
        frame = progress === target ? 0 : requestAnimationFrame(tick);
      }

      function updateTarget() {
        target = Math.min(1, Math.max(0, (window.scrollY - top) / distance));
      }

      function update() {
        updateTarget();
        if (!frame && target !== progress) frame = requestAnimationFrame(tick);
      }

      const measure = () => {
        if (!section) return;
        const bounds = section.getBoundingClientRect();
        top = bounds.top + window.scrollY - Number.parseFloat(getComputedStyle(sticky).top);
        distance = Math.max(1, bounds.height - sticky.offsetHeight);
        updateTarget();
        progress = target;
        render();
      };

      const layout = new ResizeObserver(measure);
      layout.observe(document.body);
      measure();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", measure, { passive: true });
      stop = () => {
        layout.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", measure);
        delete section.dataset.enhanced;
        delete section.dataset.step;
        delete section.dataset.phase;
        section.style.removeProperty("--p");
      };
    }

    setup();
    desktop.addEventListener("change", setup);
    reduced.addEventListener("change", setup);
    return () => {
      stop();
      desktop.removeEventListener("change", setup);
      reduced.removeEventListener("change", setup);
    };
  }, []);

  return (
    <section className="home-flow" id="como-funciona" aria-labelledby="flow-title" ref={ref}>
      {children}
    </section>
  );
}
