import type { NextConfig } from "next";

const scriptSource =
  process.env.NODE_ENV === "development"
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000",
  },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      // O Pixel da Meta envia eventos grandes por formulário dentro de um iframe.
      "form-action 'self' https://www.facebook.com",
      "frame-src 'self' https://www.facebook.com",
      "frame-ancestors 'self'",
      "font-src 'self' data:",
      "style-src 'self' 'unsafe-inline'",
      `${scriptSource} https://connect.facebook.net https://bzrcdn.openai.com`,
      "connect-src 'self' https://connect.facebook.net https://www.facebook.com https://bzr.openai.com https://bzrcdn.openai.com",
      "img-src 'self' data: blob: https://www.facebook.com https://bzr.openai.com",
      "object-src 'none'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

/** Domínio oficial. Fixo de propósito: o destino não pode variar por ambiente. */
const CANONICAL_ORIGIN = "https://moneysystem.com.br";

/**
 * Endereço de produção da Vercel que o Google indexou como cópia do site.
 * Os endereços de preview já saem com `x-robots-tag: noindex` e ficam de fora.
 */
const DUPLICATE_HOST = "money-system-site\\.vercel\\.app";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      // Primeiro da lista: leva ao domínio oficial antes de qualquer outra regra.
      {
        source: "/:path*",
        has: [{ type: "host", value: DUPLICATE_HOST }],
        destination: `${CANONICAL_ORIGIN}/:path*`,
        permanent: true,
      },
      // Duas páginas tratavam da mesma rejeição; ficou a da seção de erros.
      {
        source: "/ajuda/rejeicao-866-troco-guia",
        destination: "/ajuda/erros/rejeicao-866-troco-incorreto",
        permanent: true,
      },
      {
        source: "/terms",
        destination: "/termos",
        permanent: true,
      },
      {
        source: "/anuncios",
        destination: "/ad",
        permanent: true,
      },
      {
        source: "/automotivo",
        destination: "/solucoes/automotivo",
        permanent: true,
      },
      {
        source:
          "/blog/2025-08-21-moneysystem-erp-completo-para-pequenas-empresas",
        destination:
          "/blog/2025-11-05-moneysystem-erp-completo-para-pequenas-empresas",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/:file(icons\\.svg)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:dir(fonts|videos)/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, max-age=0",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
