export const THEME_NAMES = [
  "silver",
  "brown",
  "futuristic",
  "red",
  "happy",
] as const;

export type ThemeName = (typeof THEME_NAMES)[number];
