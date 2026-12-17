import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AdLanding } from "@/components/AdLanding";
import { adSegments, getAdSegment } from "@/content/ad-segments";

import { buildAdMetadata } from "../metadata";

type PageProps = {
  params: Promise<{ segmento: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return adSegments.map((segment) => ({ segmento: segment.slug as string }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { segmento } = await params;
  const content = getAdSegment(segmento);
  return content ? buildAdMetadata(content) : {};
}

export default async function AdSegmentPage({ params }: PageProps) {
  const { segmento } = await params;
  const content = getAdSegment(segmento);
  if (!content) notFound();

  return <AdLanding content={content} />;
}
