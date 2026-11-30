"use client";

import { useRef, type ReactNode } from "react";

export function MobileMenu({ children }: { children: ReactNode }) {
  const toggle = useRef<HTMLElement>(null);

  return (
    <details
      className="mobile-menu"
      onKeyDown={(event) => {
        const menu = event.currentTarget;
        if (!menu.open) return;

        if (event.key === "Escape") {
          menu.open = false;
          toggle.current?.focus();
          return;
        }

        if (event.key !== "Tab") return;
        const lastLink = menu.querySelector<HTMLAnchorElement>(".mobile-menu__panel > a:last-child");
        if (event.shiftKey && event.target === toggle.current) {
          event.preventDefault();
          lastLink?.focus();
        } else if (!event.shiftKey && event.target === lastLink) {
          event.preventDefault();
          toggle.current?.focus();
        }
      }}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
          event.currentTarget.open = false;
          toggle.current?.focus();
        }
      }}
    >
      <summary ref={toggle} aria-label="Menu principal">
        <span />
        <span />
      </summary>
      {children}
    </details>
  );
}
