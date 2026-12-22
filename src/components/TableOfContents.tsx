import { tasty } from '@tenphi/tasty';
import Disclosure from './ui/Disclosure';

export interface TocHeading {
  slug: string;
  text: string;
}

const TITLE = 'On this page';

const List = tasty({
  as: 'ol',
  styles: {
    display: 'flex',
    flow: 'column',
    margin: 0,
    padding: 0,
    listStyle: 'none',
    // Marks the link of the section in view, in browsers that support it.
    scrollTargetGroup: 'auto',

    Link: {
      $: '> li > a',
      display: 'flex',
      alignItems: 'center',
      height: 'min 4.5x',
      padding: '.5x 0',
      preset: 'nav',
      color: {
        '': '#text-soft',
        // The support check is needed: without it, a browser that doesn't know
        // the selector also drops the default color, which negates it.
        '@supports($, :target-current) & @own(:target-current)': '#accent-text',
        '@own(:hover)': '#text',
      },
      textDecoration: 'none',
      transition: 'color',
    },
  },
});

function Links({ headings }: { headings: TocHeading[] }) {
  return (
    <List>
      {headings.map(({ slug, text }) => (
        <li key={slug}>
          <a href={`#${slug}`}>{text}</a>
        </li>
      ))}
    </List>
  );
}

const Aside = tasty({
  as: 'nav',
  styles: {
    display: 'flex',
    hide: {
      '': false,
      '@mobile | @tablet': true,
    },
    flow: 'column',
    gap: '1x',
    position: 'sticky',
    inset: '12x top',
    height: 'max (100dvh - 14x)',
    overflow: 'auto',
    scrollbar: 'thin',

    Title: { preset: 'nav / strong', color: '#text' },
  },
  elements: { Title: 'span' },
});

const Inline = tasty({
  as: 'nav',
  styles: {
    hide: {
      '': true,
      '@mobile | @tablet': false,
    },
    padding: '1x 0',
    border: '1bw solid #border top bottom',
  },
});

/** The post's sections, beside the text on a wide screen. */
export function TocAside({ headings }: { headings: TocHeading[] }) {
  return (
    <Aside aria-label={TITLE}>
      <Aside.Title>{TITLE}</Aside.Title>
      <Links headings={headings} />
    </Aside>
  );
}

/** The post's sections, folded above the text on a narrow screen. */
export function TocInline({ headings }: { headings: TocHeading[] }) {
  return (
    <Inline aria-label={TITLE}>
      <Disclosure label={TITLE}>
        <Links headings={headings} />
      </Disclosure>
    </Inline>
  );
}
