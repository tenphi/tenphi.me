import { useGlobalStyles, useRawCSS } from '@tenphi/tasty';

export default function GlobalStyles() {
  useRawCSS(`
    @view-transition {
      navigation: auto;
    }

    @media (prefers-reduced-motion: reduce) {
      ::view-transition-group(*),
      ::view-transition-old(*),
      ::view-transition-new(*) { animation: none !important; }
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    img { max-width: 100%; height: auto; display: block; }
    h1, h2, h3, h4 { text-wrap: balance; }
    p, li { text-wrap: pretty; }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
  `);

  useGlobalStyles('html', {
    font: true,
    color: '#text',
    fill: '#page',
    // Keeps the target of an in-page link clear of the topbar.
    scrollPadding: '12x top',
    containerType: 'scroll-state',
    containerName: 'page',
    '-webkit-font-smoothing': 'antialiased',
    '-moz-osx-font-smoothing': 'grayscale',
  });

  useGlobalStyles('body', {
    preset: 't2',
    // The page's gutter.
    padding: {
      '': '0 3x 2x',
      '@mobile': '1x 2x',
    },
  });

  useGlobalStyles('.astro-route-announcer', {
    position: 'absolute',
    inset: '0 top left',
    width: '1bw',
    height: '1bw',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  });

  return null;
}
