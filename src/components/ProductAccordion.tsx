"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";

type Item = {
  title: string;
  description: string;
  screen: ReactNode;
};

export function ProductAccordion({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowDown": next = (index + 1) % items.length; break;
      case "ArrowUp": next = (index - 1 + items.length) % items.length; break;
      case "Home": next = 0; break;
      case "End": next = items.length - 1; break;
      default: return;
    }
    event.preventDefault();
    event.currentTarget.closest(".product-accordion")
      ?.querySelector<HTMLButtonElement>(`#product-trigger-${next}`)?.focus();
  }

  return (
    <div className="product-accordion">
      {items.map(({ title, description, screen }, index) => (
        <div className="product-accordion__item" key={title}>
          <h3>
            <button
              type="button"
              id={`product-trigger-${index}`}
              aria-expanded={active === index}
              aria-disabled={active === index ? true : undefined}
              aria-controls={`product-panel-${index}`}
              onClick={() => setActive(index)}
              onKeyDown={(event) => moveFocus(event, index)}
            >
              {title}
              <span className="disclosure-symbol" aria-hidden="true" />
            </button>
          </h3>
          <p hidden={active !== index}>{description}</p>
          <div
            className="product-accordion__panel"
            id={`product-panel-${index}`}
            aria-labelledby={`product-trigger-${index}`}
            role="region"
            hidden={active !== index}
          >
            {screen}
          </div>
        </div>
      ))}
      <noscript>
        <style>{".product-accordion [hidden]{display:block!important}.product-accordion__panel{position:static!important;margin-bottom:16px}"}</style>
      </noscript>
    </div>
  );
}
