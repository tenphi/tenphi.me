import { configure, generateTypographyTokens } from '@tenphi/tasty';

import { GLASS_RECIPES, GLASS_TOKENS } from './glass';
import { colorTokens } from './theme';

const typographyTokens = generateTypographyTokens({
  // The page title of the home, hobbies, projects and blog pages.
  display: {
    fontSize: 'clamp(40px, 4.8vw, 60px)',
    lineHeight: '1.04',
    letterSpacing: '-0.035em',
    fontWeight: '650',
    boldFontWeight: '650',
  },
  // A post's title: longer, so a step smaller.
  h1: {
    fontSize: 'clamp(34px, 4.7vw, 60px)',
    lineHeight: '1.06',
    letterSpacing: '-0.035em',
    fontWeight: '650',
    boldFontWeight: '650',
  },
  h2: {
    fontSize: {
      '': '34px',
      '@mobile': '28px',
    },
    lineHeight: '1.15',
    letterSpacing: '-0.025em',
    fontWeight: '650',
    boldFontWeight: '650',
  },
  h3: {
    fontSize: {
      '': '23px',
      '@mobile': '21px',
    },
    lineHeight: '1.3',
    letterSpacing: '-0.015em',
    fontWeight: '650',
    boldFontWeight: '650',
  },
  // A piece of music's title, in its card.
  piece: {
    fontSize: {
      '': '44px',
      '@mobile': '34px',
    },
    lineHeight: '1.05',
    letterSpacing: '-0.03em',
    fontWeight: '650',
    boldFontWeight: '650',
  },
  // The first paragraph of a post.
  lead: {
    fontSize: {
      '': '23px',
      '@mobile': '20px',
    },
    lineHeight: '1.5',
    letterSpacing: '-0.01em',
    fontWeight: '420',
    boldFontWeight: '600',
  },
  t1: {
    fontSize: {
      '': '19px',
      '@mobile': '18px',
    },
    lineHeight: '1.6',
    fontWeight: '420',
    boldFontWeight: '600',
  },
  t2: {
    fontSize: '16px',
    lineHeight: '1.5',
    fontWeight: '420',
    boldFontWeight: '600',
  },
  prose: {
    fontSize: {
      '': '18px',
      '@mobile': '17px',
    },
    lineHeight: '1.7',
    fontWeight: '420',
    boldFontWeight: '600',
  },
  t3: {
    fontSize: '14px',
    lineHeight: '1.5',
    fontWeight: '420',
    boldFontWeight: '600',
  },
  nav: {
    fontSize: '15px',
    lineHeight: '1.4',
    fontWeight: '420',
    boldFontWeight: '600',
  },
  code: {
    fontSize: '14px',
    lineHeight: '1.5',
    fontWeight: '500',
    boldFontWeight: '600',
    fontFamily: '"Source Code Pro", ui-monospace, monospace',
  },
  'code-small': {
    fontSize: '12px',
    lineHeight: '1.6',
    fontWeight: '500',
    boldFontWeight: '600',
    fontFamily: '"Source Code Pro", ui-monospace, monospace',
  },
  'code-block': {
    fontSize: '15px',
    lineHeight: '1.65',
    fontWeight: '500',
    boldFontWeight: '600',
    fontFamily: '"Source Code Pro", ui-monospace, monospace',
  },
  'code-large': {
    fontSize: '17px',
    lineHeight: '1.5',
    fontWeight: '500',
    boldFontWeight: '600',
    fontFamily: '"Source Code Pro", ui-monospace, monospace',
  },
  label: {
    fontSize: '14px',
    lineHeight: '1.4',
    fontWeight: '600',
    boldFontWeight: '700',
  },
});

configure({
  states: {
    '@mobile': '@media(w < 640px)',
    '@tablet': '@media(640px <= w < 1024px)',
    '@desktop': '@media(w >= 1024px)',
    '@dark':
      '@root(:has(input[name="theme"][value="dark"]:checked)) | (@media(prefers-color-scheme: dark) & @root(:has(input[name="theme"][value="system"]:checked)))',
    '@high-contrast':
      '@root(:has(input[name="highContrast"][value="on"]:checked)) | (@media(prefers-contrast: more) & @root(:has(input[name="highContrast"][value="system"]:checked)))',
  },
  units: {
    // The radius of small cards: code blocks, charts, the popover.
    cr: '14px',
  },
  tokens: {
    $gap: '8px',
    $radius: '6px',
    $transition: '.15s',
    '$card-radius': '1cr',
    // Page-level cards: projects, the hue slider, music.
    '$large-card-radius': {
      '': '2cr',
      '@mobile': '(1cr + 1x)',
    },
    '$max-width': '1040px',
    '$prose-width': '680px',
    '$font-sans': '"Onest", system-ui, -apple-system, sans-serif',
    '$font-mono': '"Source Code Pro", ui-monospace, monospace',
    '$default-font-size': '16px',
    '$default-line-height': 1.5,
    '$default-font-weight': '400',
    ...typographyTokens,
    ...colorTokens,
    ...GLASS_TOKENS,
    // The page and what lies on it. The two surfaces trade places in dark: a
    // card is lighter than the page in both schemes, so it reads as raised.
    '#page': {
      '': '#surface-2',
      '@dark': '#surface',
    },
    '#card': {
      '': '#surface',
      '@dark': '#surface-2',
    },
    '#scrollbar-thumb': '#border',
    '#scrollbar-track': '#border.4',
  },
  recipes: GLASS_RECIPES,
  globalStyles: {
    body: {
      display: 'flex',
      flow: 'column',
      fill: '#page',
      color: '#text',
      preset: 't2',
      height: 'min 100dvh',
    },
    code: {
      preset: 'code',
    },
    a: {
      radius: '1r',
      outline: {
        '': 'none',
        ':focus-visible': '2bw solid #focus / 1bw',
      },
    },
    button: {
      radius: '1r',
      outline: {
        '': 'none',
        ':focus-visible': '2bw solid #focus / 1bw',
      },
    },
  },
  replaceTokens: {
    '$content-width': '$max-width',
  },
});
