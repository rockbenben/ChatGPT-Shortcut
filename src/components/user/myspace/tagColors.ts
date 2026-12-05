// Preset color keys persisted in user customTags definitions (keep keys stable for backend compatibility)
export const PRESET_TAG_COLORS = [
  "magenta",
  "red",
  "volcano",
  "orange",
  "gold",
  "lime",
  "green",
  "cyan",
  "blue",
  "geekblue",
  "purple",
] as const;

export type PresetTagColor = (typeof PRESET_TAG_COLORS)[number];

const PRESET_COLOR_SET = new Set<string>(PRESET_TAG_COLORS);
const HEX_COLOR_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

/** Resolve a stored custom tag color to a CSS color value independent of antd CSS-var scopes. */
export function resolveTagDotColor(color?: string): string {
  if (!color) return "var(--site-tag-default)";
  if (PRESET_COLOR_SET.has(color)) return `var(--site-tag-${color})`;
  if (HEX_COLOR_RE.test(color)) return color;
  return "var(--site-tag-default)";
}
