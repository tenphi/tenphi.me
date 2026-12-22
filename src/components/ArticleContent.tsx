import { tasty } from '@tenphi/tasty';

const ArticleContent = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    flow: 'column',
    preset: 'prose',
    width: 'min 0',

    // The opening paragraph.
    Lead: {
      // eslint-disable-next-line tasty/no-state-in-selector -- Only the article's own first paragraph: `@own()` on every `p` would also match one in a list item or a preview.
      $: '> p:first-child',
      preset: 'lead',
    },

    H2: {
      $: 'h2',
      preset: 'h2',
      color: '#text',
      margin: {
        '': '7x 0 2.5x',
        '@own(:first-child)': '0 0 2.5x',
        '@own(:last-child)': '7x 0 0',
      },
    },
    H3: {
      $: 'h3',
      preset: 'h3',
      color: '#text',
      margin: {
        '': '4x 0 1.5x',
        '@own(:first-child)': '0 0 1.5x',
        '@own(:last-child)': '4x 0 0',
      },
    },
    P: {
      $: 'p',
      margin: {
        '': '0 0 2.5x',
        '@own(:last-child) & !@own(:is(summary +))': '0',
      },
    },
    A: {
      $: 'a',
      preset: 'inherit / strong',
      color: '#accent-text',
      textDecoration: {
        '': 'none',
        '@own(:hover)': 'underline',
      },
    },
    Ul: {
      $: 'ul',
      margin: {
        '': '0 0 2.5x',
        '@own(:last-child)': '0',
      },
      padding: '3x left',
    },
    Ol: {
      $: 'ol',
      margin: {
        '': '0 0 2.5x',
        '@own(:last-child)': '0',
      },
      padding: '3x left',
    },
    Li: {
      $: 'li',
      margin: '0 0 1x',
    },
    Blockquote: {
      $: 'blockquote',
      margin: {
        '': '0 0 2.5x',
        '@own(:last-child)': '0',
      },
      padding: '2x left',
      border: '3bw left',
      preset: 'italic',
      color: '#text-soft',
    },
    Hr: {
      $: 'hr',
      border: 'none',
      height: '1bw',
      fill: '#border',
      margin: {
        '': '3x 0',
        '@own(:first-child)': '0 0 3x',
        '@own(:last-child)': '3x 0 0',
      },
    },

    // A screenshot gets a frame. A drawing (SVG) stands on its own.
    Image: {
      $: 'img',
      width: 'max 100%',
      height: 'auto',
      margin: '0 auto',
      border: {
        '': true,
        '@own([src$=".svg"])': 'none',
      },
      radius: {
        '': '2x',
        '@own([src$=".svg"])': '0',
      },
    },
    Details: {
      $: 'details',
      border: true,
      radius: true,
      padding: '1x 2x',
      margin: {
        '': '0 0 2.5x',
        '@own(:last-child)': '0',
      },
    },
    Summary: {
      $: 'summary',
      preset: 'bold',
      cursor: 'pointer',
      color: '#accent-text',
      listStyleType: 'none',
      display: 'flex',
      flow: 'row',
      gap: '1x',
      align: 'center',
    },
    SummaryMarker: {
      $: 'summary::marker',
      hide: true,
    },
    SummaryWebkitMarker: {
      $: 'summary::-webkit-details-marker',
      hide: true,
    },
    SummaryChevron: {
      $: 'summary::before',
      content: '""',
      display: 'inline-block',
      width: '.4em',
      height: '.4em',
      border: '2bw solid #accent-text top right',
      transform: 'rotate(45deg)',
      transition: 'translate',
      flexShrink: '0',
    },
    SummaryChevronOpen: {
      // eslint-disable-next-line tasty/no-state-in-selector -- The chevron is a pseudo-element, so `@own()` can't read its details' `open`.
      $: 'details[open] > summary::before',
      transform: 'rotate(135deg)',
    },
    Code: {
      $: 'p > code, li > code',
      preset: 'code',
      // eslint-disable-next-line tasty/prefer-shorthand-property -- Follows the text around it: the lead's code is larger.
      fontSize: '.88em',
      fill: '#accent-tint-surface',
      padding: '.15em .4em',
      radius: '.75x',
    },
    Pre: {
      $: 'pre',
      fill: '#card',
      color: '#syntax-text',
      padding: '2x 2.5x',
      radius: '2x',
      overflow: 'auto',
      preset: 'code',
      lineHeight: '1.65',
      border: true,
      scrollbar: 'thin',
      margin: {
        '': '0 0 2.5x',
        '@own(:last-child)': '0',
      },
    },
    PreCode: {
      $: 'pre code',
      fill: '#clear',
      padding: '0',
      whiteSpace: 'pre',
    },
    Table: {
      $: 'table',
      width: '100%',
      borderCollapse: 'collapse',
      margin: {
        '': '0 0 2.5x',
        '@own(:last-child)': '0',
      },
      preset: 'code',
    },
    Th: {
      $: 'th',
      textAlign: 'left',
      padding: '1x 2x',
      border: 'bottom 2bw',
      preset: 'code / strong',
    },
    Td: {
      $: 'td',
      padding: '1x 2x',
      border: 'bottom',
    },
  },
});

export default ArticleContent;
