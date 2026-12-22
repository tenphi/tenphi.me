import { useId } from 'react';
import { tasty } from '@tenphi/tasty';

// The harnesspm logo (assets/harnesspm.svg in the harnesspm repo), drawn
// inline so it turns with the hue slider. At the site's default hue, 210, it
// has exactly the original's colors.
const turned = (token: string) =>
  `oklch(from ${token} l c calc(h + $primary-hue - 210))`;

const Logo = tasty({
  as: 'svg',
  styles: {
    display: 'block',

    Rail1: { stopColor: turned('#logo-rail-1') },
    Rail2: { stopColor: turned('#logo-rail-2') },
    Rail3: { stopColor: turned('#logo-rail-3') },
    Bridge1: { stopColor: turned('#logo-bridge-1') },
    Bridge2: { stopColor: turned('#logo-bridge-2') },
    Bridge3: { stopColor: turned('#logo-bridge-3') },
  },
  elements: {
    Rail1: 'stop',
    Rail2: 'stop',
    Rail3: 'stop',
    Bridge1: 'stop',
    Bridge2: 'stop',
    Bridge3: 'stop',
  },
});

export default function HarnesspmLogo({ size = 48 }: { size?: number }) {
  const id = useId();
  const rail = `${id}-rail`;
  const bridge = `${id}-bridge`;

  return (
    <Logo viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id={rail} x1="0" y1="0" x2=".35" y2="1">
          <Logo.Rail1 offset="0" />
          <Logo.Rail2 offset=".52" />
          <Logo.Rail3 offset="1" />
        </linearGradient>
        <linearGradient id={bridge} x1="0" y1=".5" x2="1" y2=".5">
          <Logo.Bridge1 offset="0" />
          <Logo.Bridge2 offset=".42" />
          <Logo.Bridge3 offset="1" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${rail})`}
        d="M4 13 21 3v48L4 61ZM43 13 60 3v48L43 61Z"
      />
      <path fill={`url(#${bridge})`} d="M4 32 60 15v17L4 49Z" />
    </Logo>
  );
}
