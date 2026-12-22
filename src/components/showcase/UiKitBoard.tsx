import { tasty } from '@tenphi/tasty';
import {
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconDatabase,
  IconSearch,
  IconTable,
  IconX,
} from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { OpenTile } from './Tile';

// Miniatures of components the UI Kit ships, each under its name in the kit,
// on a dotted board that fades into the card.
const Board = tasty(OpenTile, {
  styles: {
    gap: '2x',
    padding: {
      '': '3.5x 3.5x 0',
      '@mobile': '2.5x 2.5x 0',
    },
    preset: 't3',
    color: '#text',

    Dots: {
      position: 'absolute',
      inset: '0',
      image: 'radial-gradient(circle at center, #border 1bw, #clear 1.5bw)',
      backgroundSize: '2x 2x',
      mask: 'linear-gradient(#black 50%, #clear)',
    },
    Column: {
      position: 'relative',
      display: 'flex',
      flow: 'column',
      justifyContent: 'space-between',
      gap: '2x',
      flexGrow: '1',
      flexBasis: '0',
      width: 'min 0',
      // A phone has room for two.
      hide: {
        '': false,
        '@own(:last-child) & @mobile': true,
      },
    },
    Piece: {
      display: 'flex',
      flow: 'column',
      gap: '.5x',
    },
    Name: {
      preset: 'code',
      color: '#text-soft',
    },
    Row: {
      display: 'flex',
      flow: 'row',
      alignItems: 'center',
      gap: {
        '': '1x',
        '@mobile': '.5x',
      },
    },
    // A panel, a menu, a field: anything with a surface of its own.
    Box: {
      display: 'flex',
      flow: 'column',
      gap: '1x',
      padding: '1.25x',
      radius: '1x',
      fill: '#card',
      border: '1bw solid #border',
    },
    Field: {
      display: 'flex',
      flow: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1x',
      padding: '.75x 1.25x',
      radius: '1x',
      fill: '#card',
      border: '1bw solid #border',
      color: '#text-soft',
    },
    Button: {
      padding: '.75x 2x',
      radius: '1x',
      preset: 't3 / strong',
      color: '#accent-surface-text',
      fill: '#accent-surface',
      border: '1bw solid #accent-surface',
    },
    QuietButton: {
      padding: '.75x 2x',
      radius: '1x',
      preset: 't3 / strong',
      fill: '#card',
      border: '1bw solid #border',
    },
    Switch: {
      display: 'flex',
      justifyContent: 'flex-end',
      width: '4.5x',
      height: '2.5x',
      padding: '.25x',
      radius: 'round',
      fill: '#accent-surface',
    },
    Knob: {
      width: '2x',
      height: '2x',
      radius: 'round',
      fill: '#accent-surface-text',
    },
    Check: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '2x',
      height: '2x',
      radius: '.5x',
      color: '#accent-surface-text',
      fill: '#accent-surface',
    },
    Chip: {
      display: 'flex',
      alignItems: 'center',
      gap: '.5x',
      padding: '.25x 1x',
      radius: '.75x',
      fill: '#accent-tint-surface',
    },
    Rail: {
      position: 'relative',
      height: '.5x',
      margin: '1x 0',
      radius: 'round',
      image: 'linear-gradient(90deg, #accent-surface 64%, #border 64%)',
    },
    Thumb: {
      position: 'absolute',
      inset: '50% top, 64% left',
      translate: '-50% -50%',
      width: '2x',
      height: '2x',
      radius: 'round',
      fill: '#card',
      border: '2bw solid #accent-surface',
    },
    Month: { margin: '0 auto', preset: 't3 / strong' },
    Days: {
      '$t3-font-size': {
        '': '14px',
        '@mobile': '12px',
      },
      preset: 't3',
      display: 'grid',
      gridColumns: 'repeat(7, 1fr)',
      gap: '.25x 0',
      textAlign: 'center',
    },
    Day: {
      padding: '.125x 0',
      fill: {
        '': '#clear',
        '@own(in-range)': '#accent-tint-surface',
        '@own(picked)': '#accent-surface',
      },
      color: {
        '': '#text',
        '@own(picked)': '#accent-surface-text',
      },
      radius: {
        '': '0',
        '@own(picked)': '.75x',
      },
    },
    Value: { preset: 'h3' },
    Soft: { color: '#text-soft' },
    Bars: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: '.5x',
      height: '6x',
    },
    Bar: {
      flexGrow: 1,
      height: '$bar',
      radius: '.25x top',
      fill: {
        '': '#ramp-3',
        '@own(:last-child)': '#accent-surface',
      },
    },
    Tabs: { display: 'flex' },
    Tab: {
      padding: '.75x 1x',
      preset: 't3 / strong',
      color: {
        '': '#text-soft',
        '@own(selected)': '#text',
      },
      border: {
        '': '2bw solid #border bottom',
        '@own(selected)': '2bw solid #accent-surface bottom',
      },
    },
    Item: {
      display: 'flex',
      flow: 'row',
      alignItems: 'center',
      gap: '1x',
      padding: '.5x .75x',
      margin: '0 -.75x',
      radius: '.75x',
      fill: {
        '': '#clear',
        '@own(active)': '#accent-tint-surface',
      },
    },
    Keys: {
      preset: 'code',
      color: '#text-soft',
      margin: 'auto left',
    },
  },
  elements: {
    Dots: 'div',
    Column: 'div',
    Piece: 'div',
    Name: 'span',
    Row: 'div',
    Box: 'div',
    Field: 'div',
    Button: 'span',
    QuietButton: 'span',
    Switch: 'span',
    Knob: 'span',
    Check: 'span',
    Chip: 'span',
    Rail: 'div',
    Thumb: 'span',
    Month: 'span',
    Days: 'div',
    Day: 'span',
    Value: 'span',
    Soft: 'span',
    Bars: 'div',
    Bar: 'span',
    Tabs: 'div',
    Tab: 'span',
    Item: 'div',
    Keys: 'span',
  },
});

const FIRST_DAY = 7;
const RANGE = [15, 18] as const;
const BARS = [38, 52, 44, 66, 58, 81, 74, 100];

function Piece({ name, children }: { name: string; children: ReactNode }) {
  return (
    <Board.Piece>
      <Board.Name>{name}</Board.Name>
      {children}
    </Board.Piece>
  );
}

/** Some of Cube UI Kit's components, in this site's colors. */
export default function UiKitBoard() {
  return (
    <Board>
      <Board.Dots />
      <Board.Column>
        <Piece name="CommandMenu">
          <Board.Box>
            <Board.Row>
              <IconSearch size={16} />
              <Board.Soft>Search</Board.Soft>
              <Board.Keys>⌘K</Board.Keys>
            </Board.Row>
            <Board.Item mods={{ active: true }}>
              <IconDatabase size={16} />
              Data model
            </Board.Item>
            <Board.Item>
              <IconTable size={16} />
              Reports
            </Board.Item>
          </Board.Box>
        </Piece>
        <Piece name="TagInput">
          <Board.Field>
            <Board.Row>
              <Board.Chip>
                city <IconX size={12} />
              </Board.Chip>
              <Board.Chip>
                status <IconX size={12} />
              </Board.Chip>
            </Board.Row>
          </Board.Field>
        </Piece>
        <Piece name="Slider">
          <Board.Rail>
            <Board.Thumb />
          </Board.Rail>
        </Piece>
        <Piece name="Checkbox">
          <Board.Row>
            <Board.Check>
              <IconCheck size={12} stroke={3} />
            </Board.Check>
            Refresh daily
          </Board.Row>
        </Piece>
      </Board.Column>
      <Board.Column>
        <Piece name="Calendar">
          <Board.Box>
            <Board.Row>
              <IconChevronLeft size={16} />
              <Board.Month>June</Board.Month>
              <IconChevronRight size={16} />
            </Board.Row>
            <Board.Days>
              {Array.from({ length: 28 }, (_, i) => i + FIRST_DAY).map(
                (day) => (
                  <Board.Day
                    key={day}
                    mods={{
                      inRange: day > RANGE[0] && day < RANGE[1],
                      picked: day === RANGE[0] || day === RANGE[1],
                    }}
                  >
                    {day > 30 ? day - 30 : day}
                  </Board.Day>
                ),
              )}
            </Board.Days>
          </Board.Box>
        </Piece>
        <Piece name="Button">
          <Board.Row>
            <Board.Button>Save</Board.Button>
            <Board.QuietButton>Cancel</Board.QuietButton>
          </Board.Row>
        </Piece>
        <Piece name="Select">
          <Board.Field>
            Dimension
            <IconChevronDown size={16} />
          </Board.Field>
        </Piece>
      </Board.Column>
      <Board.Column>
        <Piece name="StatsCard">
          <Board.Box>
            <Board.Soft>Orders</Board.Soft>
            <Board.Value>27,641</Board.Value>
            <Board.Bars>
              {BARS.map((height, index) => (
                <Board.Bar key={index} tokens={{ $bar: `${height}%` }} />
              ))}
            </Board.Bars>
          </Board.Box>
        </Piece>
        <Piece name="Tabs">
          <Board.Tabs>
            <Board.Tab mods={{ selected: true }}>Results</Board.Tab>
            <Board.Tab>Chart</Board.Tab>
            <Board.Tab>SQL</Board.Tab>
          </Board.Tabs>
        </Piece>
        <Piece name="Toast">
          <Board.Field>
            <Board.Row>
              <IconCheck size={16} />
              Report saved
            </Board.Row>
          </Board.Field>
        </Piece>
        <Piece name="Switch">
          <Board.Row>
            <Board.Switch>
              <Board.Knob />
            </Board.Switch>
            Live data
          </Board.Row>
        </Piece>
      </Board.Column>
    </Board>
  );
}
