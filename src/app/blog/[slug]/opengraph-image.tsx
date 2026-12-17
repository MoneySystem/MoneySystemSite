import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { getBlogPost } from "@/content/blog";

export const alt = "Artigo do Blog MoneySystem";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// Paleta "Ordem Viva" (src/app/motion.css). O ImageResponse não lê CSS, então os valores vão aqui.
const CARBONO = "#0b0f0c";
const CARBONO_3 = "#222a23";
const VERDE_VIVO = "#a8ec5e";
const TEXTO = "#eef1ec";
const TEXTO_2 = "#b4bdb3";

function titleSize(title: string) {
  if (title.length > 90) return 52;
  if (title.length > 60) return 62;
  return 72;
}

export default async function BlogPostOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const title = post?.title ?? "Blog MoneySystem";
  const category = post?.categories[0] ?? "Gestão empresarial";
  const logo = await readFile(join(process.cwd(), "public/logo.svg"));
  const logoData = `data:image/svg+xml;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: CARBONO,
          color: TEXTO,
        }}
      >
        {/* O fio: a haste do "$" da logo vira a régua lateral. */}
        <div
          style={{
            display: "flex",
            width: 10,
            height: "100%",
            background: VERDE_VIVO,
          }}
        />
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 76px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <img
              src={logoData}
              alt=""
              width={220}
              height={76}
              style={{ objectFit: "contain" }}
            />
            <div
              style={{
                display: "flex",
                padding: "10px 18px",
                border: `2px solid ${CARBONO_3}`,
                borderRadius: 999,
                color: VERDE_VIVO,
                fontSize: 24,
                fontWeight: 600,
              }}
            >
              {category}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 980,
              fontSize: titleSize(title),
              lineHeight: 1.05,
              letterSpacing: "-2px",
              fontWeight: 650,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontSize: 26,
              color: TEXTO_2,
            }}
          >
            <span
              style={{
                display: "flex",
                width: 14,
                height: 14,
                borderRadius: 999,
                background: VERDE_VIVO,
              }}
            />
            Blog MoneySystem · moneysystem.com.br/blog
          </div>
        </div>
      </div>
    ),
    size,
  );
}
