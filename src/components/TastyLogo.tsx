import { tasty } from '@tenphi/tasty';

// The Tasty logo (public/tasty.svg on tasty.style), drawn inline so it follows
// the site's theme: the frosting takes the accent color and the cup the text
// color. An <img> can't read the theme, so the hue slider, dark mode and high
// contrast wouldn't reach it.
const Logo = tasty({
  as: 'svg',
  styles: {
    display: 'block',
    svgFill: '#text',

    // The accent solved against the icon tile's fill (#surface-2).
    Frosting: { svgFill: '#accent-text-2' },
  },
  elements: {
    Frosting: 'g',
  },
});

export default function TastyLogo({ size = 48 }: { size?: number }) {
  return (
    <Logo viewBox="0 0 80 80" width={size} height={size} aria-hidden="true">
      <Logo.Frosting>
        <path d="M37 1C49 4 54 15 42 20C34 23.3 24 23 17 28C14 14 39 13 37 1Z" />
        <path d="M54 12C66 18 65 29 54 32.5C41 37 20 34.8 9 44C3 23 54 32 54 12Z" />
        <path d="M65.5 26C75 30 77 39 70 44H20C32 37.5 60 41 65.5 26Z" />
      </Logo.Frosting>
      <path
        fillRule="evenodd"
        d="M6 48H74L65 70Q63 76 56 76H24Q17 76 15 70ZM26 53V59H36V71H44V59H54V53Z"
      />
    </Logo>
  );
}
