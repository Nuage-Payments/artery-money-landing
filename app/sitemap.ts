import type { MetadataRoute } from "next";
import { LEGAL_PAGES } from "@/components/legalPages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://artery.money/" },
    ...LEGAL_PAGES.map((p) => ({ url: `https://artery.money/legal/${p.slug}` })),
  ];
}
