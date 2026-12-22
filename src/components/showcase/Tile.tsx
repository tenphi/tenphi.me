import { tasty } from '@tenphi/tasty';

// The picture inside a featured project's card. Decoration only: the card's
// text says what the project is, so assistive technology skips it.
const Tile = tasty({
  as: 'div',
  'aria-hidden': true,
  styles: {
    position: 'relative',
    display: 'flex',
    flexGrow: 1,
    height: 'min 24x',
    radius: '2x',
    overflow: 'hidden',
    fill: '#page',
    userSelect: 'none',
  },
});

// A picture with no box of its own: it sits straight on the card and takes the
// card's whole top.
export const OpenTile = tasty(Tile, {
  styles: {
    margin: {
      '': '-3.5x -3.5x 0',
      '@mobile': '-2.5x -2.5x 0',
    },
    radius: '$large-card-radius top',
    fill: '#clear',
  },
});

export default Tile;
