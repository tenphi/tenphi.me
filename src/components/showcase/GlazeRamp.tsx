import { tasty } from '@tenphi/tasty';
import Tile from './Tile';

const STEPS = [1, 2, 3, 4, 5, 6, 7] as const;

const Ramp = tasty(Tile, {
  styles: {
    // Each step's color. The steps set it one by one.
    '#step': '#ramp-1',

    Step: { flexGrow: 1, fill: '#step' },
  },
  elements: { Step: 'span' },
});

/** Seven steps of the site's own hue, evenly spaced in OKHST tone. */
export default function GlazeRamp() {
  return (
    <Ramp>
      {STEPS.map((step) => (
        <Ramp.Step key={step} tokens={{ '#step': `#ramp-${step}` }} />
      ))}
    </Ramp>
  );
}
