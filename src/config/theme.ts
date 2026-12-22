import { glaze } from '@tenphi/glaze';

const primary = glaze(210, 100, { pastel: true });

// Glaze's default tone windows apply (light 10–100, dark 15–95), so no
// scheme needs a hand-picked color.
primary.colors({
  // --- Surfaces -----------------------------------------------------------
  // `surface` sits at the end of the scale: the lightest surface in light, the
  // darkest in dark. `surface-2` is one step in. The page and the cards take
  // turns on the two, so a card is lighter than the page in both schemes: see
  // `#page` and `#card` in tasty.ts.
  surface: { tone: 100, saturation: 0.056 },
  'surface-2': {
    base: 'surface',
    tone: '-4',
    saturation: 0.084,
  },
  // A quiet accent fill: inline code, the current page in the topbar, the
  // hobbies teaser. It's the surface furthest from `surface`, so text and
  // links take it as their base: a floor met here is met on every surface.
  'accent-tint-surface': {
    base: 'surface',
    tone: ['-7', '-6'],
    saturation: 0.4,
  },

  // --- Text ---------------------------------------------------------------
  text: {
    base: 'accent-tint-surface',
    tone: 0,
    contrast: { apca: 'body' },
    saturation: 0.042,
  },
  'text-soft': {
    base: 'accent-tint-surface',
    tone: 20,
    contrast: { apca: 'content' },
    saturation: 0.028,
  },
  // Links and accent text: WCAG AA (AAA in high contrast) on every surface.
  'accent-text': {
    base: 'accent-tint-surface',
    contrast: 'AA',
    saturation: 1,
  },
  'accent-text-hover': {
    base: 'accent-text',
    tone: '-14',
    saturation: 1,
  },
  border: {
    base: 'surface',
    tone: ['-15', '-30'],
    saturation: 0.21,
  },
  focus: {
    base: 'accent-tint-surface',
    tone: 50,
    contrast: { apca: 'content' },
    saturation: 0.8,
  },

  // --- Accent fills -------------------------------------------------------
  'accent-surface-text': {
    tone: 100,
    mode: 'fixed',
  },
  'accent-surface': {
    base: 'accent-surface-text',
    tone: '-48',
    contrast: { wcag: 'AA' },
    saturation: 1,
    mode: 'fixed',
  },
  // Hover fill for accent surfaces: a step darker, so the text keeps its
  // contrast (≈6:1, ≈8.7:1 in high contrast). High contrast takes an absolute
  // tone, because its AAA floor already darkens `accent-surface`.
  'accent-surface-hover': {
    base: 'accent-surface-text',
    tone: ['-60', 28],
    contrast: { wcag: 'AA' },
    saturation: 1,
    mode: 'fixed',
  },

  // Context series in charts: a gray that stays darker than the accent in
  // every scheme, so an accent line and a gray line never read as the same
  // color (checked for color vision deficiencies too).
  'chart-muted': {
    base: 'surface-2',
    tone: [30, 20],
    contrast: 3,
    saturation: 0.028,
    mode: 'fixed',
  },

  // --- Artwork ------------------------------------------------------------
  // Decorative, so without floors.
  // The ramp on the Glaze card: even tone steps of the site's hue.
  ...Object.fromEntries(
    [90, 78, 66, 54, 42, 30, 18].map((tone, index) => [
      `ramp-${index + 1}`,
      { tone, saturation: 0.9, mode: 'fixed' as const },
    ]),
  ),

  // --- Shadows ------------------------------------------------------------
  // Decorative lighting stays off at the high-contrast black floor.
  shadow: {
    type: 'shadow',
    bg: 'surface',
    intensity: [2, 0],
  },
  'small-shadow': {
    type: 'shadow',
    bg: 'surface',
    intensity: [4, 0],
  },
  // Behind the photo dialog. The same near-black in every scheme.
  scrim: { tone: 4, saturation: 0.05, mode: 'static', opacity: 0.96 },
  'scrim-text': { tone: 97, saturation: 0.05, mode: 'static' },
});

// The harnesspm logo's gradient stops, as in assets/harnesspm.svg in its
// repository. `static` keeps them exact in every scheme. The logo component
// turns them with the site's hue.
const logo = glaze(257, 100);

logo.colors({
  'rail-1': { from: '#35e7ff', mode: 'static' },
  'rail-2': { from: '#2786ff', mode: 'static' },
  'rail-3': { from: '#4940ff', mode: 'static' },
  'bridge-1': { from: '#2454ff', mode: 'static' },
  'bridge-2': { from: '#27bcff', mode: 'static' },
  'bridge-3': { from: '#46fbff', mode: 'static' },
});

const syntax = glaze(210, 90);

syntax.colors({
  // The base for contrast only: code blocks take the card's fill. It has the
  // tone of `surface-2`, so the floors hold on cards in every scheme.
  bg: { tone: 96, saturation: 0.1 },
  text: {
    base: 'bg',
    tone: 0,
    contrast: { apca: 'body' },
    saturation: 0,
  },
  comment: {
    base: 'bg',
    contrast: { apca: 'content' },
    saturation: 0.01,
    hue: 210,
  },
  punctuation: {
    base: 'bg',
    contrast: { apca: 'content' },
    saturation: 0.01,
    hue: 210,
  },
  keyword: {
    base: 'bg',
    contrast: { apca: 'content' },
    saturation: 0.65,
  },
  string: {
    base: 'bg',
    contrast: { apca: 'content' },
    saturation: 0.55,
    hue: 15,
  },
  token: {
    base: 'bg',
    contrast: { apca: 'content' },
    saturation: 0.55,
    hue: 125,
  },
  property: {
    base: 'bg',
    contrast: { apca: 'content' },
    saturation: 0.55,
    hue: 155,
  },
  number: {
    base: 'bg',
    contrast: { apca: 'content' },
    saturation: 0.6,
    hue: 70,
  },
  function: {
    base: 'bg',
    contrast: { apca: 'content' },
    saturation: 0.55,
    hue: 210,
  },
  value: {
    base: 'bg',
    contrast: { apca: 'content' },
    saturation: 0.5,
    hue: 210,
  },
  operator: {
    base: 'bg',
    contrast: { apca: 'content' },
    saturation: 0.5,
    hue: 340,
  },
});

const STATES = {
  dark: ':has(input[name="theme"][value="dark"]:checked) | (@media(prefers-color-scheme: dark) & :has(input[name="theme"][value="system"]:checked))',
  highContrast:
    ':has(input[name="highContrast"][value="on"]:checked) | (@media(prefers-contrast: more) & :has(input[name="highContrast"][value="system"]:checked))',
};
const MODES = { highContrast: true };

// --- Primary palette: pastel + splitHue -----------------------------------
// Glaze emits oklch colors referencing `var(--primary-hue)` plus a
// `$primary-hue` token. Registered through `configure({ tokens })` alongside
// the syntax tokens; Tasty preserves `var()` inside the oklch color values,
// so a single `--primary-hue` CSS var rotates the whole UI palette.
export const primaryPalette = glaze.palette(
  { primary },
  { primary: 'primary' },
);
const primaryTokens = primaryPalette.tasty({
  prefix: true,
  splitHue: true,
  states: STATES,
  modes: MODES,
});

// --- Syntax palette: non-pastel, no splitHue ------------------------------
// Full saturation for readability, inline colors (no hue rotation). Used for
// code highlighting (shiki theme references `--syntax-*-color`).
export const syntaxPalette = glaze.palette({ syntax });
const syntaxTokens = syntaxPalette.tasty({
  prefix: true,
  primary: false,
  states: STATES,
  modes: MODES,
});

// --- Logo colors: exact, so no states and no splitHue ---------------------
const logoTokens = glaze
  .palette({ logo })
  .tasty({ prefix: true, primary: false, modes: { dark: false } });

// The page's color in each scheme, for `<meta name="theme-color">`: the same
// surfaces as the `#page` token.
const pageHex = primaryPalette.tokens({ format: 'hex' });
export const pageColors = {
  light: pageHex.light['surface-2'],
  dark: pageHex.dark['surface'],
};

// All tokens registered with Tasty at runtime.
export const colorTokens = { ...primaryTokens, ...syntaxTokens, ...logoTokens };
