import { tasty } from '@tenphi/tasty';
import type { ReactNode } from 'react';

// A row of icon options, one selected: UniAria's RadioGroup. The radios work
// as plain HTML until (and without) the script.
const Group = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    flow: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '2x',

    // UniAria's hosts only carry behavior.
    Host: { $: 'tp-radio', display: 'contents' },

    Label: {
      preset: 'label',
      color: '#text-soft',
      whiteSpace: 'nowrap',
    },
    // A glass pill track. The options inside aren't glass: the selected one
    // is a plain tint of the text color.
    Track: {
      recipe: 'glass',
      display: 'flex',
      flow: 'row',
      // Options keep apart by the same 2px that keeps them off the track edge.
      gap: '.25x',
      padding: '.25x',
      radius: 'round',
      '#glass-fill': '#page',
    },
    TrackEdge: { $: 'Track::before', recipe: 'glass-edge' },
  },
  elements: {
    Label: 'span',
    Track: 'div',
  },
});

const Option = tasty({
  as: 'label',
  styles: {
    position: 'relative',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '5.5x',
    height: '4x',
    radius: 'round',
    color: {
      '': '#text-soft',
      'hovered | :has(input:checked)': '#text',
    },
    fill: {
      '': '#clear',
      hovered: '#text.04',
      ':has(input:checked)': '#text.1',
      ':has(input:checked) & @high-contrast': '#text.2',
    },
    outline: {
      '': 'none',
      ':has(input:focus-visible)': '2bw solid #focus / 1bw',
    },
    transition: 'color, fill',
    userSelect: 'none',

    // Covers the option, so a screen reader's cursor lands on it.
    Input: {
      position: 'absolute',
      inset: 0,
      margin: 0,
      opacity: 0,
      cursor: 'pointer',
    },
  },
  elements: {
    Input: 'input',
  },
});

export interface SegmentedOption {
  value: string;
  label: string;
  icon: ReactNode;
}

interface SegmentedControlProps {
  /** The radios' name. The theme's CSS states and the saved choice use it. */
  name: string;
  label: string;
  /** The first option is the default. */
  options: SegmentedOption[];
}

export default function SegmentedControl({
  name,
  label,
  options,
}: SegmentedControlProps) {
  return (
    <tp-radio-group name={name}>
      <Group data-uni="radio-group">
        <Group.Label>{label}</Group.Label>
        <Group.Track>
          {options.map((option, index) => (
            <tp-radio key={option.value} value={option.value}>
              <Option data-uni="radio" title={option.label}>
                <Option.Input
                  type="radio"
                  name={name}
                  value={option.value}
                  defaultChecked={index === 0}
                />
                {option.icon}
                <span data-element="Label" className="sr-only">
                  {option.label}
                </span>
              </Option>
            </tp-radio>
          ))}
        </Group.Track>
      </Group>
    </tp-radio-group>
  );
}
