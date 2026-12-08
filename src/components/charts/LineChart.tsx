import { tasty } from '@tenphi/tasty';

import ChartFigure from './ChartFigure';

/**
 * A static line chart for shares (0–100%) over a few categories, such as
 * weeks. One series takes the accent and the others stay gray, each named at
 * its end. Hovering a column shows its values; a table holds them all.
 * Rendered on the server: no client JavaScript.
 */

type Tone = 'accent' | 'muted';

export interface LineSeries {
  name: string;
  /** Percentages, 0–100, one per category. */
  values: number[];
  tone: Tone;
}

export interface LineCategory {
  label: string;
  /** A shorter label for phones, such as "Nov 17" for "Nov 17–22". */
  short?: string;
  /** A second, quieter line under the label, such as "2 days". */
  note?: string;
}

interface LineChartProps {
  title: string;
  description?: string;
  summary: string;
  /** The heading of the categories' column in the table view. */
  categoryName: string;
  categories: LineCategory[];
  series: LineSeries[];
}

const TICKS = [100, 75, 50, 25, 0];
// End labels closer than this (in % of the plot's height) are pushed apart.
const LABEL_GAP = 10;

const Chart = tasty({
  as: 'div',
  styles: {
    display: 'grid',
    // The y-axis labels, the plot, and room for the end labels.
    gridColumns: '5x 1fr 10x',
    gridRows: {
      '': '30x auto',
      '@mobile': '24x auto',
    },
    rowGap: '1x',

    YAxis: {
      position: 'relative',
    },
    Area: {
      position: 'relative',
      isolation: 'isolate',
    },
    XAxis: {
      display: 'flex',
      flow: 'row',
      gridColumn: '2',
    },
  },
  elements: {
    YAxis: 'div',
    Area: 'div',
    XAxis: 'div',
  },
});

const Tick = tasty({
  as: 'span',
  tokenProps: ['y'] as const,
  styles: {
    position: 'absolute',
    inset: '$y top, 1x right',
    transform: 'translateY(-50%)',
    preset: 't3',
    color: '#text-soft',
    fontVariantNumeric: 'tabular-nums',
  },
});

const GridLine = tasty({
  as: 'span',
  tokenProps: ['y'] as const,
  styles: {
    position: 'absolute',
    inset: '$y top, 0 left right',
    border: 'top',
  },
});

const Line = tasty({
  as: 'svg',
  styles: {
    position: 'absolute',
    inset: 0,
    display: 'block',
    width: '100%',
    height: '100%',
    overflow: 'visible',
    color: {
      '': '#chart-muted',
      'tone=accent': '#accent-text',
    },
  },
});

const Dot = tasty({
  as: 'span',
  tokenProps: ['x', 'y'] as const,
  styles: {
    position: 'absolute',
    inset: '$y top, $x left',
    width: '1.25x',
    height: '1.25x',
    transform: 'translate(-50%, -50%)',
    radius: 'round',
    fill: {
      '': '#chart-muted',
      'tone=accent': '#accent-text',
    },
    // A ring in the card's color keeps the dot apart from the line under it.
    shadow: '0 0 0 2bw #surface',
  },
});

const EndLabel = tasty({
  as: 'span',
  tokenProps: ['x', 'y'] as const,
  styles: {
    position: 'absolute',
    inset: '$y top, ($x + 1.5x) left',
    transform: 'translateY(-50%)',
    display: 'flex',
    gap: '.5x',
    preset: 't3',
    color: '#text-soft',
    whiteSpace: 'nowrap',
    fontVariantNumeric: 'tabular-nums',

    Name: {
      preset: 't3 / strong',
      color: '#text',
    },
  },
  elements: {
    Name: 'span',
  },
});

const Column = tasty({
  as: 'span',
  tokenProps: ['x', 'width'] as const,
  styles: {
    position: 'absolute',
    inset: '0 top bottom, $x left',
    width: '$width',

    // The crosshair sits under the lines and dots.
    Rule: {
      position: 'absolute',
      inset: '0 top bottom, 50% left',
      width: '1bw',
      fill: '#border',
      zIndex: '-1',
      opacity: {
        '': '0',
        ':hover': '1',
      },
    },
    Tip: {
      position: 'absolute',
      // Beside the column, so the hovered points stay in sight.
      inset: {
        '': '1x top, (100% + 1x) left',
        'side=left': '1x top, (100% + 1x) right',
      },
      zIndex: '1',
      display: 'flex',
      hide: {
        '': true,
        ':hover': false,
      },
      flow: 'column',
      gap: '.5x',
      padding: '1x 1.5x',
      fill: '#surface',
      border: true,
      radius: true,
      shadow: '0 1x 2x #shadow',
      preset: 't3',
      color: '#text',
      whiteSpace: 'nowrap',
      pointerEvents: 'none',
    },
    TipTitle: {
      preset: 't3 / strong',
    },
    TipRow: {
      display: 'flex',
      flow: 'row',
      align: 'center',
      gap: '1x',
      fontVariantNumeric: 'tabular-nums',
    },
    TipValue: {
      preset: 't3 / strong',
      margin: 'auto left',
    },
  },
  elements: {
    Rule: 'span',
    Tip: 'span',
    TipTitle: 'span',
    TipRow: 'span',
    TipValue: 'span',
  },
});

const Swatch = tasty({
  as: 'span',
  styles: {
    width: '1x',
    height: '1x',
    radius: 'round',
    flexShrink: '0',
    fill: {
      '': '#chart-muted',
      'tone=accent': '#accent-text',
    },
  },
});

const AxisLabel = tasty({
  as: 'span',
  styles: {
    display: 'flex',
    flow: 'column',
    flexGrow: '1',
    flexShrink: '1',
    flexBasis: '0',
    width: 'min 0',
    textAlign: 'center',
    preset: 't3',
    color: '#text-soft',

    Full: {
      hide: {
        '': false,
        '@mobile': true,
      },
    },
    Short: {
      hide: {
        '': true,
        '@mobile': false,
      },
    },
    Note: {
      opacity: '.8',
    },
  },
  elements: {
    Full: 'span',
    Short: 'span',
    Note: 'span',
  },
});

const percent = (value: number) => `${Math.round(value)}%`;

// Each category's point sits in the middle of its column.
const xOf = (index: number, count: number) => ((index + 0.5) / count) * 100;
const yOf = (value: number) => 100 - value;

function endLabelPositions(series: LineSeries[]) {
  const labels = series
    .map((item, index) => ({
      index,
      y: yOf(item.values[item.values.length - 1]),
    }))
    .sort((a, b) => a.y - b.y);

  for (let i = 1; i < labels.length; i++) {
    labels[i].y = Math.max(labels[i].y, labels[i - 1].y + LABEL_GAP);
  }

  const positions: number[] = [];

  for (const label of labels) {
    positions[label.index] = label.y;
  }

  return positions;
}

export default function LineChart({
  title,
  description,
  summary,
  categoryName,
  categories,
  series,
}: LineChartProps) {
  const count = categories.length;
  const lastX = xOf(count - 1, count);
  const labelY = endLabelPositions(series);
  // Gray lines first, so the accent line is drawn on top.
  const drawOrder = [...series].sort(
    (a, b) => Number(a.tone === 'accent') - Number(b.tone === 'accent'),
  );
  const fullLabel = (category: LineCategory) =>
    category.note ? `${category.label} (${category.note})` : category.label;

  return (
    <ChartFigure
      title={title}
      description={description}
      summary={summary}
      table={{
        columns: [categoryName, ...series.map((item) => item.name)],
        rows: categories.map((category, index) => [
          fullLabel(category),
          ...series.map((item) => percent(item.values[index])),
        ]),
      }}
    >
      <Chart aria-hidden="true">
        <Chart.YAxis>
          {TICKS.map((tick) => (
            <Tick key={tick} y={`${yOf(tick)}%`}>
              {percent(tick)}
            </Tick>
          ))}
        </Chart.YAxis>
        <Chart.Area>
          {TICKS.map((tick) => (
            <GridLine key={tick} y={`${yOf(tick)}%`} />
          ))}
          {drawOrder.map((item) => (
            <Line
              key={item.name}
              mods={{ tone: item.tone }}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <polyline
                points={item.values
                  .map((value, index) => `${xOf(index, count)},${yOf(value)}`)
                  .join(' ')}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </Line>
          ))}
          {drawOrder.map((item) =>
            item.values.map((value, index) => (
              <Dot
                key={`${item.name}-${index}`}
                mods={{ tone: item.tone }}
                x={`${xOf(index, count)}%`}
                y={`${yOf(value)}%`}
              />
            )),
          )}
          {series.map((item, index) => (
            <EndLabel key={item.name} x={`${lastX}%`} y={`${labelY[index]}%`}>
              <EndLabel.Name>{item.name}</EndLabel.Name>
              {percent(item.values[item.values.length - 1])}
            </EndLabel>
          ))}
          {categories.map((category, index) => (
            <Column
              key={category.label}
              mods={{ side: index < count / 2 ? 'right' : 'left' }}
              x={`${(index / count) * 100}%`}
              width={`${100 / count}%`}
            >
              <Column.Rule />
              <Column.Tip>
                <Column.TipTitle>{fullLabel(category)}</Column.TipTitle>
                {series.map((item) => (
                  <Column.TipRow key={item.name}>
                    <Swatch mods={{ tone: item.tone }} />
                    {item.name}
                    <Column.TipValue>
                      {percent(item.values[index])}
                    </Column.TipValue>
                  </Column.TipRow>
                ))}
              </Column.Tip>
            </Column>
          ))}
        </Chart.Area>
        <Chart.XAxis>
          {categories.map((category) => (
            <AxisLabel key={category.label}>
              <AxisLabel.Full>{category.label}</AxisLabel.Full>
              <AxisLabel.Short>
                {category.short ?? category.label}
              </AxisLabel.Short>
              {category.note ? (
                <AxisLabel.Note>{category.note}</AxisLabel.Note>
              ) : null}
            </AxisLabel>
          ))}
        </Chart.XAxis>
      </Chart>
    </ChartFigure>
  );
}
