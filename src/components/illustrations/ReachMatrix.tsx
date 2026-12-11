import { Fragment } from 'react';
import { IconCheck, IconClock, IconX } from '@tabler/icons-react';
import { tasty } from '@tenphi/tasty';

import ChartFigure from '../charts/ChartFigure';

/**
 * What reaches an agent from a repository and from the libraries it
 * installs, in three setups: a session started in the repository, one
 * started in the folder above several, and either with harnesspm. The
 * article's two jobs read straight off it: the middle column, and the
 * bottom half. Every line is its own grid with the same columns, so they
 * line up without a table; the "Show the data" table is what assistive
 * technology reads. Rendered on the server: no client JavaScript.
 */

type State = 'yes' | 'late' | 'no';

interface Cell {
  state: State;
  /** A condition on a "yes", such as "once trusted". */
  note?: string;
}

interface Row {
  name: string;
  cells: [Cell, Cell, Cell];
}

interface Group {
  name: string;
  rows: Row[];
}

const SETUPS = [
  'Started in one repo',
  'Started above several',
  'With harnesspm',
] as const;

const YES: Cell = { state: 'yes' };
const LATE: Cell = { state: 'late' };
const NO: Cell = { state: 'no' };
const TRUSTED: Cell = { state: 'yes', note: 'once trusted' };

const GROUPS: Group[] = [
  {
    name: 'The repository',
    rows: [
      { name: 'Rules and docs', cells: [YES, LATE, YES] },
      { name: 'Skills', cells: [YES, LATE, YES] },
      { name: 'Tools', cells: [YES, LATE, YES] },
      { name: 'Hooks', cells: [YES, NO, YES] },
    ],
  },
  {
    name: 'Its libraries',
    rows: [
      { name: 'Rules and docs', cells: [NO, NO, YES] },
      { name: 'Skills', cells: [NO, NO, YES] },
      { name: 'Tools', cells: [NO, NO, TRUSTED] },
      { name: 'Hooks', cells: [NO, NO, TRUSTED] },
    ],
  },
];

const WORDS: Record<State, string> = {
  yes: 'known from the first turn',
  late: 'late',
  no: 'never',
};

const describe = (cell: Cell) =>
  cell.note ? `${WORDS[cell.state]}, ${cell.note}` : WORDS[cell.state];

const Matrix = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    flow: 'column',
  },
});

// The name column, then one column per setup. On a phone the setups keep
// their share and the headings wrap.
const COLUMNS = {
  '': 'minmax(0, 1.4fr) repeat(3, minmax(0, 1fr))',
  '@mobile': 'minmax(0, 1.2fr) repeat(3, minmax(0, 1fr))',
};
const GAP = {
  '': '0 2x',
  '@mobile': '0 1x',
};

const Head = tasty({
  as: 'div',
  styles: {
    display: 'grid',
    gridColumns: COLUMNS,
    alignItems: 'end',
    gap: GAP,
    padding: '0 0 .5x',

    Setup: {
      preset: 't3 / strong',
      color: '#text-soft',
      textAlign: 'center',
    },
    // The fix's column: the one that reads all checks.
    Ours: {
      preset: 't3 / strong',
      color: '#accent-text',
      textAlign: 'center',
    },
  },
  elements: {
    Setup: 'span',
    Ours: 'span',
  },
});

const GroupTitle = tasty({
  as: 'div',
  styles: {
    preset: 'overline',
    color: '#text-soft',
    padding: '2x 0 .75x',
  },
});

const Line = tasty({
  as: 'div',
  styles: {
    display: 'grid',
    gridColumns: COLUMNS,
    alignItems: 'center',
    gap: GAP,
    padding: '1x 0',
    border: 'top',

    Name: {
      preset: 't3',
      color: '#text',
    },
  },
  elements: {
    Name: 'span',
  },
});

const Mark = tasty({
  as: 'span',
  modProps: { state: ['yes', 'late', 'no'] as const },
  styles: {
    // The word sits beside its icon, so every row stays one line; a phone's
    // narrow column stacks them.
    display: 'flex',
    flow: {
      '': 'row',
      '@mobile': 'column',
    },
    alignItems: 'center',
    justifyContent: 'center',
    gap: {
      '': '.5x',
      '@mobile': '.25x',
    },
    textAlign: 'center',
    preset: 't3',
    color: {
      '': '#text-soft',
      'state=yes': '#accent-text',
      'state=late': '#text',
    },

    Note: {
      preset: 't3',
      color: '#text-soft',
    },
  },
  elements: {
    Note: 'span',
  },
});

const Legend = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    flow: 'row wrap',
    gap: '.5x 2x',
    margin: '1.5x 0 0',
    padding: '1.5x 0 0',
    border: 'top',
    preset: 't3',
    color: '#text-soft',

    Item: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '.5x',
    },
  },
  elements: {
    Item: 'span',
  },
});

function Icon({ state, size }: { state: State; size: number }) {
  if (state === 'yes') return <IconCheck aria-hidden="true" size={size} />;
  if (state === 'late') return <IconClock aria-hidden="true" size={size} />;
  return <IconX aria-hidden="true" size={size} />;
}

function StateMark({ cell }: { cell: Cell }) {
  return (
    <Mark state={cell.state}>
      <Icon state={cell.state} size={16} />
      {cell.state === 'late' ? <span>late</span> : null}
      {cell.note ? <Mark.Note>{cell.note}</Mark.Note> : null}
    </Mark>
  );
}

export default function ReachMatrix() {
  return (
    <ChartFigure
      title="What reaches the agent"
      description="Job one is the middle column; job two, the bottom half."
      summary="A session started in one repository gets its rules, docs, skills, tools and hooks, but none of its libraries'. A session started above several repositories gets their rules, docs, skills and tools late and their hooks never. With harnesspm, all of it reaches the agent, the libraries' tools and hooks once trusted."
      table={{
        columns: ['What', ...SETUPS],
        rows: GROUPS.flatMap((group) =>
          group.rows.map((row) => [
            `${group.name}: ${row.name.toLowerCase()}`,
            ...row.cells.map(describe),
          ]),
        ),
      }}
    >
      <Matrix aria-hidden="true">
        <Head>
          <span />
          <Head.Setup>{SETUPS[0]}</Head.Setup>
          <Head.Setup>{SETUPS[1]}</Head.Setup>
          <Head.Ours>{SETUPS[2]}</Head.Ours>
        </Head>
        {GROUPS.map((group) => (
          <Fragment key={group.name}>
            <GroupTitle>{group.name}</GroupTitle>
            {group.rows.map((row) => (
              <Line key={row.name}>
                <Line.Name>{row.name}</Line.Name>
                {row.cells.map((cell, index) => (
                  <StateMark key={SETUPS[index]} cell={cell} />
                ))}
              </Line>
            ))}
          </Fragment>
        ))}
        <Legend>
          <Legend.Item>
            <Icon state="yes" size={14} />
            known from the first turn
          </Legend.Item>
          <Legend.Item>
            <Icon state="late" size={14} />
            only once the agent opens a file there, if at all
          </Legend.Item>
          <Legend.Item>
            <Icon state="no" size={14} />
            never
          </Legend.Item>
        </Legend>
      </Matrix>
    </ChartFigure>
  );
}
