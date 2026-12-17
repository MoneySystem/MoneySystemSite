import type { Metadata } from "next";

import type { AdLandingContent } from "@/content/ad-segments";

/** Landings de anúncio: fora do índice, mas com links seguidos. */
export function buildAdMetadata(content: AdLandingContent): Metadata {
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: { canonical: content.path },
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
      },
    },
  };
}
