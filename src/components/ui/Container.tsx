import { tasty } from '@tenphi/tasty';

const Container = tasty({
  as: 'div',
  styles: {
    width: 'initial 100% $max-width',
    margin: '0 auto',
  },
});

export default Container;
