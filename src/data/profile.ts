import type { MediaSlot } from "@/components/Media";
import type { ContactBlock, ShareBlock } from "./contact";
import type { ThemeName } from "./themes";

export type LinkItem = { label: string; href: string };
export type SymbolName = "code" | "layers" | "bolt" | "users" | "dice" | "chat";

export interface BaseSection {
  id: string;
  title: string;
  eyebrow?: string;
  subtitle?: string;
  layout?: "split" | "center" | "wide";
  background?: "base" | "tint" | "dark";
  hidden?: boolean;
}

export interface HeroBlock extends BaseSection {
  type: "hero";
  accent?: string;
  media?: MediaSlot;
  primary?: LinkItem;
  secondary?: LinkItem;
  cue?: LinkItem;
  location?: string;
}

export interface Feature {
  title: string;
  text: string;
  icon: SymbolName;
  price?: string;
  link?: LinkItem;
}

export interface WorkItem {
  title: string;
  text: string;
  media: MediaSlot;
  preview?: MediaSlot;
  tags?: string[];
  link?: LinkItem;
}

export interface Gathering {
  title: string;
  start: string;
  end?: string;
  venue: string;
  address?: string;
  seats: number;
  sample?: boolean;
}

export interface Game {
  title: string;
  players: [number, number];
  minutes: number;
  complexity: string;
  genre: string;
  tags?: string[];
  media?: MediaSlot;
}

export interface Catalog extends BaseSection {
  type: "catalog";
  items: Game[];
  labels: {
    search: string;
    players: string;
    duration: string;
    complexity: string;
    genre: string;
    reset: string;
    empty: string;
    minutes: string;
    upTo: string;
    results: string;
  };
}

export interface Events extends BaseSection {
  type: "events";
  items: Gathering[];
  timeZone: string;
  locale: string;
  labels: { available: string; full: string; sample: string; rsvp: string; timeZone: string };
}

export type Section =
  | HeroBlock
  | (BaseSection & { type: "showcase"; items: WorkItem[] })
  | (BaseSection & { type: "highlights" | "services"; items: Feature[] })
  | (BaseSection & { type: "gallery"; items: { media: MediaSlot; caption?: string }[] })
  | (BaseSection & { type: "about"; text: string; media: MediaSlot; facts?: { label: string; value: string; logo?: MediaSlot }[] })
  | (BaseSection & { type: "team"; items: { name: string; role: string; bio?: string; media: MediaSlot }[] })
  | (BaseSection & { type: "testimonials"; items: { text: string; by: string; source?: LinkItem }[] })
  | (BaseSection & { type: "faq"; items: { question: string; answer: string }[] })
  | Catalog | Events | ContactBlock | ShareBlock;

export interface SiteProfile {
  slug: string;
  brand: {
    name: string;
    wordmark: string;
    tagline: string;
    logo: MediaSlot;
    icon: string;
    appleIcon: string;
  };
  seo: {
    title: string;
    description: string;
    image: MediaSlot;
    organization?: { name: string; logo?: string };
  };
  theme: { palette: ThemeName; tokens?: Partial<Record<`--${string}`, string>> };
  nav: LinkItem[];
  action?: LinkItem;
  sections: Section[];
  footer: { location: string; navigation: string; socials: string; top: string; extra?: LinkItem[] };
}
