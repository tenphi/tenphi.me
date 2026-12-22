import { tasty } from '@tenphi/tasty';
import type { ReactNode } from 'react';

const Intro = tasty({
  as: 'header',
  styles: {
    display: 'flex',
    flow: 'column',
    gap: '2.5x',

    Title: {
      preset: 'display',
      color: '#text',
    },
    Text: {
      preset: 't1',
      color: '#text-soft',
      width: 'max 72x',
    },
  },
  elements: { Title: 'h1', Text: 'p' },
});

interface PageIntroProps {
  title: string;
  children?: ReactNode;
}

/** A page's title and the line under it. */
export default function PageIntro({ title, children }: PageIntroProps) {
  return (
    <Intro>
      <Intro.Title>{title}</Intro.Title>
      {children && <Intro.Text>{children}</Intro.Text>}
    </Intro>
  );
}
