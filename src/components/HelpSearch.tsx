"use client";

import Link from "next/link";
import {
  type ReactNode,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { Icon } from "@/components/Icon";

type SearchItem = {
  title: string;
  summary: string;
  href: string;
  category: string;
  keywords: string[];
};

type HelpSearchProps = {
  items: SearchItem[];
  /** Ação do estado vazio (ex.: WhatsAppCta renderizado no servidor, com `data-cta`). */
  emptyAction?: ReactNode;
};

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

/** Não rouba o "/" de quem está digitando em outro campo. */
function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.closest("input, textarea, select, [contenteditable]") !== null
  );
}

export function HelpSearch({ items, emptyAction }: HelpSearchProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const focusOnSlash = (event: KeyboardEvent) => {
      if (
        event.key !== "/" ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        isTypingTarget(event.target)
      ) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
      inputRef.current?.select();
    };

    document.addEventListener("keydown", focusOnSlash);
    return () => document.removeEventListener("keydown", focusOnSlash);
  }, []);

  const results = useMemo(() => {
    const normalizedQuery = normalize(deferredQuery.trim());
    if (normalizedQuery.length < 2) return [];

    return items
      .filter((item) =>
        normalize(
          `${item.title} ${item.summary} ${item.category} ${item.keywords.join(" ")}`,
        ).includes(normalizedQuery),
      )
      .slice(0, 8);
  }, [deferredQuery, items]);

  const hasQuery = deferredQuery.trim().length >= 2;

  return (
    <div className="help-search">
      <label htmlFor="help-query">Buscar na Central de Ajuda</label>
      <div className="help-search__field">
        <Icon name="search" size={22} />
        <input
          ref={inputRef}
          id="help-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("");
          }}
          placeholder="Descreva sua dúvida..."
          autoComplete="off"
          aria-keyshortcuts="/"
          aria-describedby="help-query-hint"
        />
        <kbd className="help-search__kbd" aria-hidden="true">
          /
        </kbd>
      </div>
      <p id="help-query-hint" className="help-search__hint">
        Dica: pressione <kbd>/</kbd> em qualquer lugar da página para buscar.
      </p>

      {hasQuery ? (
        <div className="help-search__results" aria-live="polite">
          {results.length > 0 ? (
            <>
              <p>
                {results.length}{" "}
                {results.length === 1 ? "resultado" : "resultados"}
              </p>
              <ul>
                {results.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>
                      <span>{item.title}</span>
                      <small>{item.category}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="help-search__empty">
              <span className="help-search__empty-icon" aria-hidden="true">
                <Icon name="search-x" size={28} />
              </span>
              <div>
                <strong>Nenhum artigo para “{deferredQuery.trim()}”.</strong>
                <p>
                  Tente uma palavra mais curta, como “nota”, “estoque” ou
                  “caixa”, ou siga por um destes caminhos:
                </p>
                <ul className="help-search__empty-links">
                  <li>
                    <Link href="/ajuda/erros">
                      <Icon name="alert" size={16} /> Erros frequentes
                    </Link>
                  </li>
                  <li>
                    <Link href="/ajuda#categorias">
                      <Icon name="layers" size={16} /> Todas as categorias
                    </Link>
                  </li>
                  {emptyAction ? <li>{emptyAction}</li> : null}
                </ul>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
