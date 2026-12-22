import { tasty } from '@tenphi/tasty';
import Container from './Container';

// The page's column: its intro and sections, one below another.
const Page = tasty(Container, {
  styles: {
    display: 'flex',
    flow: 'column',
    gap: {
      '': '12x',
      '@mobile': '9x',
    },
    padding: {
      '': '9x 0 12x',
      '@mobile': '5x 0 8x',
    },
  },
});

export default Page;
