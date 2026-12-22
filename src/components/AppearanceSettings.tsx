import { tasty } from '@tenphi/tasty';
import {
  IconContrast,
  IconContrastOff,
  IconDeviceDesktop,
  IconMoon,
  IconPalette,
  IconSun,
} from '@tabler/icons-react';
import HueSlider from './HueSlider';
import Divider from './ui/Divider';
import SegmentedControl from './ui/SegmentedControl';

const PANEL_ID = 'appearance-panel';

const Trigger = tasty({
  as: 'button',
  styles: {
    recipe: 'glass',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '5.5x',
    height: '5.5x',
    padding: 0,
    border: 'none',
    radius: 'round',
    cursor: 'pointer',
    color: {
      '': '#accent-text',
      'hovered | open': '#accent-text-hover',
    },
    // State layers: the icon color washed over the fill, strongest while
    // pressed. Open stays tinted so the button reads as tied to its panel.
    // The glass edge and fill gradient follow each state.
    '#glass-fill': {
      '': '#accent-tint-surface',
      hovered: '#accent-tint-surface+#accent-text.08',
      open: '#accent-tint-surface+#accent-text.12',
      pressed: '#accent-tint-surface+#accent-text.16',
    },
    // Pressing lifts the button toward the viewer.
    scale: {
      '': '1',
      pressed: '1.06',
      '@media(prefers-reduced-motion: reduce)': '1',
    },
    transition: 'color, ##glass-fill, scale',

    Edge: { $: '&::before', recipe: 'glass-edge' },
  },
});

const Panel = tasty({
  as: 'div',
  styles: {
    recipe: 'glass',
    display: 'flex',
    hide: {
      '': true,
      ':popover-open': false,
    },
    flow: 'column',
    gap: '1.5x',
    width: '38x',
    padding: '2x',
    border: 'none',
    radius: '1.5cr',
    overflow: 'visible',
    color: '#text',
    outline: 'none',
    // Under the button, right edges aligned. Browsers without anchor
    // positioning get the topbar's corner.
    position: 'fixed',
    inset: {
      '': '10x top, 2x right',
      '@supports(position-area: bottom)': 'auto',
    },
    positionArea: 'bottom span-left',
    margin: '1x 0',
    '#glass-fill': '#card',
    shadow: '0 1x 4x #small-shadow, 0 .25x 1x #shadow',
    opacity: {
      '': '1',
      'entering | exiting': '0',
    },
    translate: {
      '': '0 0',
      'entering | exiting': '0 -1x',
      '@media(prefers-reduced-motion: reduce)': '0 0',
    },
    transition: 'opacity, translate',

    Edge: { $: '&::before', recipe: 'glass-edge' },
  },
});

export default function AppearanceSettings() {
  return (
    <tp-popover non-modal="">
      {/* `popoverTarget` opens the panel without JavaScript. The script removes
          it, since UniAria handles the press. */}
      <Trigger
        type="button"
        data-uni-part="popover-trigger"
        popoverTarget={PANEL_ID}
        aria-label="Appearance"
      >
        <IconPalette size={20} stroke={1.75} aria-hidden="true" />
      </Trigger>
      <Panel
        id={PANEL_ID}
        data-uni="popover"
        popover="auto"
        aria-label="Appearance"
      >
        <HueSlider />
        <Divider margin="0" />
        <SegmentedControl
          name="theme"
          label="Theme"
          options={[
            {
              value: 'system',
              label: 'System theme',
              icon: <IconDeviceDesktop size={18} aria-hidden="true" />,
            },
            {
              value: 'light',
              label: 'Light theme',
              icon: <IconSun size={18} aria-hidden="true" />,
            },
            {
              value: 'dark',
              label: 'Dark theme',
              icon: <IconMoon size={18} aria-hidden="true" />,
            },
          ]}
        />
        <SegmentedControl
          name="highContrast"
          label="High contrast"
          options={[
            {
              value: 'system',
              label: 'System contrast',
              icon: <IconDeviceDesktop size={18} aria-hidden="true" />,
            },
            {
              value: 'off',
              label: 'Normal contrast',
              icon: <IconContrastOff size={18} aria-hidden="true" />,
            },
            {
              value: 'on',
              label: 'High contrast',
              icon: <IconContrast size={18} aria-hidden="true" />,
            },
          ]}
        />
      </Panel>
    </tp-popover>
  );
}
