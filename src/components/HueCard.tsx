import { tasty } from '@tenphi/tasty';
import HueSlider from './HueSlider';
import Card from './ui/Card';
import Link from './ui/Link';

const TITLE_ID = 'hue-card-title';

const HueCardEl = tasty(Card, {
  as: 'section',
  styles: {
    display: 'grid',
    gridColumns: {
      '': 'minmax(0, 6fr) minmax(0, 5fr)',
      '@mobile | @tablet': 'minmax(0, 1fr)',
    },
    alignItems: 'center',
    gap: '2x 6x',

    Text: {
      display: 'flex',
      flow: 'column',
      gap: '.5x',
    },
    Title: { preset: 'h3', color: '#text' },
    Note: { preset: 't2', color: '#text-soft' },
  },
  elements: { Text: 'div', Title: 'h2', Note: 'p' },
});

/** A live demo of the site's theme: its one hue, for the visitor to turn. */
export default function HueCard() {
  return (
    <HueCardEl aria-labelledby={TITLE_ID}>
      <HueCardEl.Text>
        <HueCardEl.Title id={TITLE_ID}>
          This whole site runs on one hue. Drag it.
        </HueCardEl.Title>
        <HueCardEl.Note>
          Glaze solves every other color and its contrast.{' '}
          <Link href="/blog/okhst-predictable-color-generation">
            How&nbsp;it&nbsp;works
          </Link>
        </HueCardEl.Note>
      </HueCardEl.Text>
      <HueSlider inline labelledBy={TITLE_ID} />
    </HueCardEl>
  );
}
