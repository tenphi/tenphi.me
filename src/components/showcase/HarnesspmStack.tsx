import { tasty } from '@tenphi/tasty';
import drawing from '../../assets/harnesspm-stack.svg?raw';
import { OpenTile } from './Tile';

// The drawing from harnesspm's home page, placed as it is there: straight on
// the surface, with a glow and a grid that fades out, no box around it.
const Stack = tasty(OpenTile, {
  styles: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2x 2.5x 0',

    Frame: {
      position: 'relative',
      width: 'initial 100% 48x',
    },
    // The plates have fixed colors, so a filter turns the drawing with the hue
    // slider. At the site's default hue, 210, it's exactly the original. The
    // grid and the wires follow the scheme; their hue is pinned because the
    // filter turns it.
    Art: {
      // eslint-disable-next-line tasty/no-raw-color-values, tasty/prefer-custom-property-syntax -- The theme's border color, its hue pinned for the filter. Tasty 3.26 doesn't resolve a `#token` inside `oklch()` here.
      color: 'oklch(from var(--border-color) l c 257)',
      filter: 'hue-rotate(calc(($primary-hue - 210) * 1deg))',
    },
    Drawing: {
      $: 'Art > svg',
      display: 'block',
      width: '100%',
      height: 'auto',
      overflow: 'visible',
    },
    Trace: {
      // eslint-disable-next-line tasty/no-raw-color-values, tasty/prefer-custom-property-syntax -- The theme's accent color, as above.
      color: 'oklch(from var(--accent-text-color) l c 230)',
    },
    Label: {
      position: 'absolute',
      inset: '$place',
      display: 'flex',
      alignItems: 'center',
      gap: '.75x',
      preset: 'code',
      padding: '.5x 1x',
      radius: '1x',
      color: '#text',
      fill: '#card',
      border: '1bw solid #accent-text.4',
      shadow: '0 .5x 2x #shadow',
      whiteSpace: 'nowrap',
    },
    Icon: {
      width: '1.75x',
      height: '1.75x',
      color: '#accent-text',
      stroke: '#current',
    },
  },
  elements: { Frame: 'div', Art: 'div', Label: 'span', Icon: 'svg' },
});

// Each label sits where its wire ends in the drawing.
const LABELS = [
  {
    name: 'Rules',
    place: '14% auto auto 0',
    icon: 'M6 3h12v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 8h6M8 12h4M4 17h14',
  },
  {
    name: 'Docs',
    place: '24% 0 auto auto',
    icon: 'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14',
  },
  {
    name: 'Skills',
    place: '59% auto auto 0',
    icon: 'M10 3c1 6 2 8 8 9-6 1-7 3-8 9-1-6-2-8-8-9 6-1 7-3 8-9Zm9 0v5m-2.5-2.5h5M19 17v4m-2-2h4',
  },
  {
    name: 'Tools',
    place: '71% 0 auto auto',
    icon: 'M14.7 6.3 18 3a6 6 0 0 0-7.5 7.5l-7 7a2.1 2.1 0 0 0 3 3l7-7A6 6 0 0 0 21 6l-3.3 3.3-2.5-.5Z',
  },
];

/** What a library ships to coding agents with harnesspm. */
export default function HarnesspmStack() {
  return (
    <Stack>
      <Stack.Frame>
        <Stack.Art dangerouslySetInnerHTML={{ __html: drawing }} />
        {LABELS.map(({ name, place, icon }) => (
          <Stack.Label key={name} tokens={{ $place: place }}>
            <Stack.Icon
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={icon} />
            </Stack.Icon>
            {name}
          </Stack.Label>
        ))}
      </Stack.Frame>
    </Stack>
  );
}
