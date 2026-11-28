// The Charter logo: one source for the inline React logo (`src/components/logo.tsx`) and for
// `pnpm brand:icons`, which writes the SVG files, the favicons, the PWA icons and the OG image.
// The mark is a page outline opened into a "C", with three resume lines, on a gradient tile.
// Fixed colours on purpose: the logo looks the same in light and dark mode, like the templates.

/** Square mark, in a 64 unit box. */
export const MARK_SIZE = 64;

/** Indigo to violet to purple, the app's light mode `--brand-*` tokens as hex. */
export const BRAND_GRADIENT = ['#4f39f6', '#7f22fe', '#9810fa'] as const;

/** Browser chrome and PWA theme colour. */
export const BRAND_THEME_COLOR = BRAND_GRADIENT[0];

export const MARK_TILE_RADIUS = 14;

/** The opened page, drawn as a white stroke. */
export const MARK_PAGE = {
    d: 'M44 18V15a3 3 0 0 0-3-3H19a3 3 0 0 0-3 3v34a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3v-3',
    strokeWidth: 5,
} as const;

/** The resume lines: a header line, then two body lines at lower opacity. */
export const MARK_LINES = [
    { x: 24, y: 22, width: 22, height: 5, opacity: 1 },
    { x: 24, y: 31, width: 16, height: 3.5, opacity: 0.75 },
    { x: 24, y: 38, width: 12, height: 3.5, opacity: 0.75 },
] as const;

/** Lockup: the wordmark sits this far right of the mark, on this baseline (mark units). */
export const LOCKUP_GAP = 14;
export const LOCKUP_BASELINE = 46;

/** Wordmark text colours for the static lockup files (light and dark backgrounds). */
export const WORDMARK_INK = { light: '#18181b', dark: '#fafafa' } as const;
