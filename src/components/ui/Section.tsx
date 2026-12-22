import { tasty } from '@tenphi/tasty';
import type { ReactNode } from 'react';
import Link from './Link';

const SectionEl = tasty({
  as: 'section',
  styles: {
    display: 'flex',
    flow: 'column',
    gap: '3.5x',

    // Scoped to the section's own parts: what it holds has titles too.
    Head: {
      $: '>',
      display: 'flex',
      flow: 'row wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '0 3x',
    },
    Title: {
      $: '> Head >',
      preset: 'h2',
      color: '#text',
    },
  },
  elements: { Head: 'div', Title: 'h2' },
});

interface SectionProps {
  title: string;
  /** A link to the whole list, on the title's line. */
  action?: { href: string; label: string };
  children?: ReactNode;
}

/** A titled part of a page. */
export default function Section({ title, action, children }: SectionProps) {
  return (
    <SectionEl>
      <SectionEl.Head>
        <SectionEl.Title>{title}</SectionEl.Title>
        {action && (
          <Link variant="action" href={action.href}>
            {action.label}
          </Link>
        )}
      </SectionEl.Head>
      {children}
    </SectionEl>
  );
}
