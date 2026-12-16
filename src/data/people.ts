import business from "./profiles/business";
import boardgame from "./profiles/boardgame";
import type { Section, SiteProfile } from "./profile";

const profiles: Record<string, SiteProfile> = { business, boardgame };
export const sites = Object.values(profiles);
const selected = process.env.SITE_PROFILE?.trim() || "business";

if (!Object.hasOwn(profiles, selected)) {
  throw new Error(`Unknown SITE_PROFILE "${selected}". Choose ${Object.keys(profiles).join(", ")}.`);
}
export const home = profiles[selected];
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://personal-web-hao.web.app").replace(/\/+$/, "");
export const canonical = (site: SiteProfile) => `${siteUrl}/${site.slug}/`;

export function visibleSections(site: SiteProfile): Section[] {
  const now = Date.now();
  return site.sections.map(section => {
    if (section.type !== "events") return section;
    return {
      ...section,
      items: section.items.filter(item => Date.parse(item.end || item.start) >= now)
        .sort((a, b) => Date.parse(a.start) - Date.parse(b.start)),
    };
  }).filter(section => !section.hidden && (!("items" in section) || section.items.length > 0));
}
