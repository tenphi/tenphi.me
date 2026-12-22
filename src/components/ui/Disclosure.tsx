import { tasty } from '@tenphi/tasty';
import type { ReactNode } from 'react';

// UniAria's Disclosure: a button that shows and hides a panel. Without
// scripting the panel stays open and the button goes away.
const DisclosureEl = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    flow: 'column',

    Trigger: {
      display: 'flex',
      hide: {
        '': false,
        '@media(scripting: none)': true,
      },
      flow: 'row',
      alignItems: 'center',
      gap: '1x',
      height: 'min 5.5x',
      padding: '0',
      border: 'none',
      fill: '#clear',
      preset: 't2 / strong',
      color: {
        '': '#accent-text',
        '@own(hovered)': '#accent-text-hover',
      },
      textAlign: 'left',
      cursor: 'pointer',
      transition: 'color',
    },
    Chevron: {
      $: 'Trigger::after',
      content: '""',
      flexShrink: '0',
      width: '.5em',
      height: '.5em',
      margin: '0 .25x',
      border: '2bw solid #current bottom right',
      translate: '0 -.15em',
      rotate: {
        '': '45deg',
        expanded: '225deg',
      },
      transition: 'rotate',
    },
    Panel: {
      height: {
        '': '0px',
        expanded: '$panel-height',
        '@media(scripting: none)': 'auto',
      },
      overflow: 'clip',
      transition: {
        '': 'height',
        '@media(prefers-reduced-motion: reduce)': 'none',
      },
    },
  },
  elements: { Trigger: 'button', Panel: 'div' },
});

interface DisclosureProps {
  label: string;
  children: ReactNode;
}

export default function Disclosure({ label, children }: DisclosureProps) {
  return (
    <tp-disclosure>
      <DisclosureEl data-uni="disclosure">
        <DisclosureEl.Trigger type="button">{label}</DisclosureEl.Trigger>
        <DisclosureEl.Panel>{children}</DisclosureEl.Panel>
      </DisclosureEl>
    </tp-disclosure>
  );
}
