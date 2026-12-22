import { tasty } from '@tenphi/tasty';

const Link = tasty({
  as: 'a',
  styles: {
    preset: 'inherit / strong',
    color: {
      '': '#accent-text',
      ':hover': '#accent-text-hover',
    },
    textDecoration: {
      '': 'none',
      ':hover': 'underline',
    },
    transition: 'color',
  },
  variants: {
    default: {},
    // A link on its own, not in a sentence: tall enough to tap.
    action: {
      display: 'inline-flex',
      alignItems: 'center',
      height: 'min 5.5x',
      whiteSpace: 'nowrap',
    },
  },
});

export default Link;
