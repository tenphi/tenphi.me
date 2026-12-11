import type { ReactNode } from 'react';
import { tasty } from '@tenphi/tasty';

/**
 * The frame every article chart shares: a card with the title and a short
 * description, the chart, and a "Show the data" table, so no number lives
 * only in a picture. A figure whose summary already says everything it
 * shows, such as a small matrix of checks, leaves the table out.
 */
const Figure = tasty({
  as: 'figure',
  styles: {
    display: 'flex',
    flow: 'column',
    gap: '2.5x',
    margin: {
      '': '0 0 2.5x',
      ':last-child': '0',
    },
    padding: {
      '': '2.5x',
      '@mobile': '2x',
    },
    fill: '#surface',
    border: true,
    radius: '1cr',

    Caption: {
      display: 'flex',
      flow: 'column',
      gap: '.5x',
    },
    Title: {
      preset: 't2 / strong',
      color: '#text',
    },
    Description: {
      preset: 't3',
      color: '#text-soft',
    },
    Chart: {
      display: 'block',
    },
    // A wide table scrolls on a phone instead of leaving its box.
    TableScroll: {
      overflow: 'auto hidden',
      scrollbar: 'thin',
    },
    // The article's table rule sets the table's own min-width, so a frame
    // around the table holds the width that keeps its columns readable.
    TableFrame: {
      width: 'min 64x',
    },
  },
  elements: {
    Caption: 'figcaption',
    Title: 'span',
    Description: 'span',
    Chart: 'div',
    TableScroll: 'div',
    TableFrame: 'div',
  },
});

export interface ChartTable {
  columns: string[];
  rows: string[][];
}

interface ChartFigureProps {
  title: string;
  description?: string;
  /** One sentence that says what the chart shows, for screen readers. */
  summary: string;
  /** The data behind the picture. Leave it out when the summary says it all. */
  table?: ChartTable;
  children: ReactNode;
}

export default function ChartFigure({
  title,
  description,
  summary,
  table,
  children,
}: ChartFigureProps) {
  return (
    <Figure>
      <Figure.Caption>
        <Figure.Title>{title}</Figure.Title>
        {description ? (
          <Figure.Description>{description}</Figure.Description>
        ) : null}
      </Figure.Caption>
      <Figure.Chart role="img" aria-label={summary}>
        {children}
      </Figure.Chart>
      {table ? <DataTable table={table} /> : null}
    </Figure>
  );
}

function DataTable({ table }: { table: ChartTable }) {
  return (
    <details>
      <summary>Show the data</summary>
      <Figure.TableScroll>
        <Figure.TableFrame>
          <table>
            <thead>
              <tr>
                {table.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={index}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Figure.TableFrame>
      </Figure.TableScroll>
    </details>
  );
}
