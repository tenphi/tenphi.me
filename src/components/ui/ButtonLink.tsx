import { tasty } from '@tenphi/tasty';

// A link that looks like a button: the page's main action.
const ButtonLink = tasty({
  as: 'a',
  styles: {
    recipe: 'glass glass-accent',
    display: 'inline-flex',
    flow: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1x',
    preset: 't2 / strong',
    height: 'min 6x',
    padding: '0 3x',
    radius: 'round',
    color: '#accent-surface-text',
    '#glass-fill': {
      '': '#accent-surface',
      ':hover': '#accent-surface-hover',
    },
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    // Grows a little while pressed, like the other glass buttons.
    scale: {
      '': '1',
      ':active': '1.04',
      '@media(prefers-reduced-motion: reduce)': '1',
    },
    transition: '##glass-fill, scale',

    Edge: { $: '&::before', recipe: 'glass-edge' },
  },
});

export default ButtonLink;
