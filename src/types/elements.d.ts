import type { DetailedHTMLProps, HTMLAttributes } from 'react';

// UniAria's behaviors as light-DOM elements with the site's `tp-` prefix. The
// scripts in src/scripts define them; the server only writes the markup.
type HostProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'tp-popover': HostProps & { 'non-modal'?: '' };
      'tp-radio-group': HostProps & { name: string };
      'tp-radio': HostProps & { value: string };
      'tp-slider': HostProps & {
        'default-value': number;
        'max-value': number;
        'labelled-by'?: string;
      };
      'tp-disclosure': HostProps;
      'tp-dialog': HostProps;
    }
  }
}
