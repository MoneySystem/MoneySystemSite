import { describe, expect, it } from "vitest";

import { parseInlineLinks } from "./inline-links";

describe("parseInlineLinks", () => {
  it("devolve o texto intacto quando não há link", () => {
    expect(parseInlineLinks("Sem link.")).toEqual([{ text: "Sem link." }]);
  });

  it("separa texto e links internos, inclusive no começo e no fim", () => {
    expect(parseInlineLinks("[A](/a) e [B b](/b/c)")).toEqual([
      { text: "A", href: "/a" },
      { text: " e " },
      { text: "B b", href: "/b/c" },
    ]);
  });

  it("não transforma endereço externo em link", () => {
    for (const text of ["[x](https://exemplo.com)", "[x](//exemplo.com)", "[x](javascript:a)"]) {
      expect(parseInlineLinks(text)).toEqual([{ text }]);
    }
  });
});
