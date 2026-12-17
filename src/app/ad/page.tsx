import { AdLanding } from "@/components/AdLanding";
import { genericAdContent } from "@/content/ad-segments";

import { buildAdMetadata } from "./metadata";

export const metadata = buildAdMetadata(genericAdContent);

export default function AdPage() {
  return <AdLanding content={genericAdContent} />;
}
