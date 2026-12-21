import { tasty } from '@tenphi/tasty';

// The Cookbook logo (apps/reference/cookbook.svg in the Cookbook repo), drawn
// inline so it follows the site's theme: the outline takes the text color, the
// chef's hat and the pages the surface color, and the cover the accent color.
// An <img> can't read the theme, so the hue slider, dark mode and high
// contrast wouldn't reach it.
const Logo = tasty({
  as: 'svg',
  styles: {
    display: 'block',
    color: '#text',

    Paper: { svgFill: '#surface' },
    // The accent over the paper: a light tint in the light scheme and a deep
    // one in the dark, so the face drawn in the text color reads on it.
    Cover: { svgFill: '#surface+#accent-text-2.6' },
  },
  elements: {
    Paper: 'g',
    Cover: 'g',
  },
});

export default function CookbookLogo({ size = 48 }: { size?: number }) {
  return (
    <Logo viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <g
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* The chef's hat and the pages. */}
        <Logo.Paper>
          <path d="M17 29v-7C5 18 11 4 22 8c5-8 17-8 22 0 12-4 17 12 4 15v7Z" />
          <path d="M12 30h43v27q0 4-4 4H15a8 8 0 0 1-8-8V35Z" />
        </Logo.Paper>
        <path fill="none" strokeWidth={3} d="m25 15 1 7m14-7-1 7" />
        <Logo.Cover>
          <path d="M7 54V31q0-7 8-7h33v23q0 4-4 4H15q-6 0-8 5Z" />
        </Logo.Cover>
        <path fill="none" d="M16 25v25m10-16v2m13-2v2m-11 6q4 4 9 0" />
      </g>
    </Logo>
  );
}
