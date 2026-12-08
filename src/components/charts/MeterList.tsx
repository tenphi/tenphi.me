import { tasty } from '@tenphi/tasty';

import ChartFigure from './ChartFigure';

/**
 * Several shares, each against its own whole: one row per item, with its
 * name, a short note, a thin bar and the share. The sizes of the wholes
 * differ, so each row says its own count instead of drawing it.
 * Rendered on the server: no client JavaScript.
 */

export interface MeterItem {
  name: string;
  /** The size of the whole, as text, such as "~6,000". */
  total: string;
  /** The share, 0–100. */
  value: number;
  /** What the rest of the whole was, when it needs saying. */
  note?: string;
}

interface MeterListProps {
  title: string;
  description?: string;
  summary: string;
  /** What the totals count, such as "runs". */
  unit: string;
  /** The table view's column headings: the item, the total, the share, the note. */
  columns: [string, string, string, string];
  items: MeterItem[];
}

// Plain blocks, not a list: the article's list styles would reach a ul, and
// the table view is what assistive technology reads.
const List = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    flow: 'column',
    gap: '2x',
  },
});

const Row = tasty({
  as: 'div',
  styles: {
    display: 'grid',
    gridColumns: {
      '': 'minmax(0, 2fr) minmax(0, 3fr) 5x',
      '@mobile': 'minmax(0, 1fr) auto',
    },
    gridAreas: {
      '': '"name bar value"',
      '@mobile': '"name value" "bar bar"',
    },
    align: 'center',
    gap: {
      '': '0 2x',
      '@mobile': '1x 2x',
    },

    Name: {
      gridArea: 'name',
      display: 'flex',
      flow: 'column',
    },
    Title: {
      preset: 't3 / strong',
      color: '#text',
    },
    Meta: {
      preset: 't3',
      color: '#text-soft',
    },
    Value: {
      gridArea: 'value',
      textAlign: 'right',
      preset: 't2 / strong',
      color: '#text',
      fontVariantNumeric: 'tabular-nums',
    },
  },
  elements: {
    Name: 'span',
    Title: 'span',
    Meta: 'span',
    Value: 'span',
  },
});

const Track = tasty({
  as: 'span',
  tokenProps: ['value'] as const,
  styles: {
    gridArea: 'bar',
    display: 'block',
    height: '1.25x',
    radius: 'round',
    fill: '#accent-text.16',
    overflow: 'hidden',

    Fill: {
      display: 'block',
      width: '$value',
      height: '100%',
      radius: 'round',
      fill: '#accent-text',
    },
  },
  elements: {
    Fill: 'span',
  },
});

const percent = (value: number) => `${Math.round(value)}%`;

export default function MeterList({
  title,
  description,
  summary,
  unit,
  columns,
  items,
}: MeterListProps) {
  return (
    <ChartFigure
      title={title}
      description={description}
      summary={summary}
      table={{
        columns,
        rows: items.map((item) => [
          item.name,
          item.total,
          percent(item.value),
          item.note ?? '',
        ]),
      }}
    >
      <List aria-hidden="true">
        {items.map((item) => (
          <Row key={item.name}>
            <Row.Name>
              <Row.Title>{item.name}</Row.Title>
              <Row.Meta>
                {item.total} {unit}
                {item.note ? ` · ${item.note}` : null}
              </Row.Meta>
            </Row.Name>
            <Track value={`${item.value}%`}>
              <Track.Fill />
            </Track>
            <Row.Value>{percent(item.value)}</Row.Value>
          </Row>
        ))}
      </List>
    </ChartFigure>
  );
}
