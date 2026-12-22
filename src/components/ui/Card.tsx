import { tasty } from '@tenphi/tasty';

// A large glass card that lies on the page.
const Card = tasty({
  as: 'div',
  styles: {
    recipe: 'glass',
    padding: {
      '': '3.5x',
      '@mobile': '2.5x',
    },
    radius: '$large-card-radius',
    shadow: '0 .25x 1.5x #shadow',
    '#glass-fill': '#card',
    // Flat: over a card this large the fill gradient reads as a stain.
    '$glass-fill-shade': '0',
    color: '#text',

    Edge: { $: '&::before', recipe: 'glass-edge' },
  },
});

export default Card;
