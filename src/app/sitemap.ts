import type { MetadataRoute } from "next";
import { canonical, sites } from "@/data/people";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return sites.map(site => ({ url: canonical(site) }));
}
