import { tasty } from '@tenphi/tasty';
import { IconBolt, IconCheck, IconFolder, IconX } from '@tabler/icons-react';

/**
 * The article's opening picture: a session that starts in the folder above
 * its repositories sees none of their hooks — and the same folder after
 * `harnesspm sync`, where every hook runs inside its own repository. Two
 * panels stacked vertically, and inside each panel every repository gets its
 * own full-width row (wire on the left, card on the right), so a single
 * column fits even the narrowest article width. Built from plain divs so
 * every word is real text, not a label baked into an image. Rendered on the
 * server: no client JavaScript.
 */

const Scene = tasty({
  as: 'figure',
  styles: {
    display: 'flex',
    flow: 'column',
    gap: '1.5x',
    margin: '0 0 2.5x',

    // One column at every width: the panels stack, the sync chip points
    // down between them, and no row ever competes for half the page.
    Grid: {
      display: 'grid',
      gridColumns: '1fr',
      justifyItems: 'stretch',
      gap: '1.5x',
    },
    Caption: {
      preset: 't3',
      color: '#text-soft',
    },
  },
  elements: {
    Grid: 'div',
    Caption: 'figcaption',
  },
});

const Panel = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    flow: 'column',
    gap: '1.5x',
    padding: '2x',
    fill: '#surface-2',
    border: true,
    radius: '1cr',

    Header: {
      display: 'flex',
      flow: 'row',
      alignItems: 'baseline',
      gap: '1x',
      preset: 't3 / strong',
    },
    Sub: {
      preset: 't3',
      color: '#text-soft',
    },
    Tally: {
      preset: 't3',
      color: '#text-soft',
    },
    Alive: {
      preset: 't3 / strong',
      color: '#accent-text',
    },
  },
  elements: {
    Header: 'div',
    Sub: 'span',
    Tally: 'span',
    Alive: 'span',
  },
});

const Folder = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    flow: 'column',
    gap: '.5x',
    padding: '1.5x',
    fill: '#surface',
    border: true,
    radius: '.75cr',

    Row: {
      display: 'flex',
      flow: 'row',
      alignItems: 'center',
      gap: '1x',
      preset: 'code',
      color: '#text',
    },
    Note: {
      preset: 't3',
      color: '#text-soft',
      padding: '3x left',
    },
  },
  elements: {
    Row: 'div',
    Note: 'div',
  },
});

// The stack of repository rows below the folder box.
const Links = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    flow: 'column',
    gap: '1x',

    // One repository: its wire column, then the card. The wire stretches to
    // the card's height, so consecutive rows read as one tree line down from
    // the folder.
    Row: {
      display: 'grid',
      gridColumns: '6x 1fr',
      alignItems: 'stretch',
      gap: '1x',
    },
  },
  elements: {
    Row: 'div',
  },
});

const Wire = tasty({
  as: 'div',
  tokenProps: ['alive'] as const,
  styles: {
    position: 'relative',
    display: 'flex',
    flow: 'row',
    justifyContent: 'center',

    // A flex item in a stretched row: it fills the card's height without a
    // percentage.
    Line: {
      width: '2.5bw',
      fill: {
        '': '#chart-muted',
        alive: '#accent-text',
      },
    },
    Mark: {
      position: 'absolute',
      inset: '50% top, 50% left',
      transform: 'translate(-50%, -50%)',
      display: 'inline-flex',
      padding: '.5x',
      radius: 'round',
      fill: '#surface',
      border: true,
      color: {
        '': '#text-soft',
        alive: '#accent-text',
      },
    },
  },
  elements: {
    Line: 'span',
    Mark: 'span',
  },
});

const Repo = tasty({
  as: 'div',
  tokenProps: ['alive'] as const,
  styles: {
    display: 'flex',
    flow: 'column',
    gap: '1x',
    padding: '1.5x',
    fill: '#surface',
    border: true,
    radius: '.75cr',

    Row: {
      display: 'flex',
      flow: 'row',
      alignItems: 'center',
      gap: '1x',
      preset: 'code',
      color: '#text',
    },
    Hooks: {
      display: 'flex',
      flow: 'column',
      gap: '.5x',
    },
    Hook: {
      display: 'flex',
      flow: 'row',
      alignItems: 'center',
      gap: '.75x',
      preset: 't3',
      color: {
        '': '#text-soft',
        alive: '#text',
      },
    },
    State: {
      display: 'inline-flex',
      margin: 'auto left',
      color: {
        '': '#text-soft',
        alive: '#accent-text',
      },
    },
  },
  elements: {
    Row: 'div',
    Hooks: 'div',
    Hook: 'div',
    State: 'span',
  },
});

const Sync = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    Chip: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '.75x',
      padding: '1x 1.5x',
      fill: '#surface',
      border: true,
      radius: 'round',
      shadow: '0 1x 0 #illustration-shadow',
      preset: 'label',
      color: '#accent-text',
      whiteSpace: 'nowrap',

      // Points down: the panels are stacked at every width.
      Arrow: {
        transform: 'rotate(90deg)',
      },
    },
  },
  elements: {
    Chip: 'span',
    Arrow: 'span',
  },
});

const HOOKS = ['lint after every edit', 'startup check'] as const;

function WireMark({ alive }: { alive: boolean }) {
  return (
    <Wire alive={alive}>
      <Wire.Line />
      <Wire.Mark role="img" aria-label={alive ? 'wired' : 'not wired'}>
        {alive ? (
          <IconCheck aria-hidden="true" size={14} />
        ) : (
          <IconX aria-hidden="true" size={14} />
        )}
      </Wire.Mark>
    </Wire>
  );
}

function RepoCard({ name, alive }: { name: string; alive: boolean }) {
  return (
    <Repo alive={alive}>
      <Repo.Row>
        <IconFolder aria-hidden="true" size={16} />
        {name}
      </Repo.Row>
      <Repo.Hooks>
        {HOOKS.map((hook) => (
          <Repo.Hook key={hook} alive={alive}>
            <IconBolt aria-hidden="true" size={14} />
            {hook}
            <Repo.State
              role="img"
              aria-label={alive ? 'running' : 'not running'}
            >
              {alive ? (
                <IconCheck aria-hidden="true" size={14} />
              ) : (
                <IconX aria-hidden="true" size={14} />
              )}
            </Repo.State>
          </Repo.Hook>
        ))}
      </Repo.Hooks>
    </Repo>
  );
}

function PanelBody({
  alive,
  sub,
  tally,
}: {
  alive: boolean;
  sub: string;
  tally: string;
}) {
  return (
    <Panel>
      <Panel.Header>
        {alive ? 'After' : 'Before'} <Panel.Sub>{sub}</Panel.Sub>
      </Panel.Header>
      <Folder>
        <Folder.Row>
          <IconFolder aria-hidden="true" size={16} />
          ~/work
        </Folder.Row>
        <Folder.Note>the session starts here</Folder.Note>
      </Folder>
      <Links>
        <Links.Row>
          <WireMark alive={alive} />
          <RepoCard name="cube" alive={alive} />
        </Links.Row>
        <Links.Row>
          <WireMark alive={alive} />
          <RepoCard name="ui-kit" alive={alive} />
        </Links.Row>
      </Links>
      {alive ? (
        <Panel.Alive>{tally}</Panel.Alive>
      ) : (
        <Panel.Tally>{tally}</Panel.Tally>
      )}
    </Panel>
  );
}

export default function SessionMap() {
  return (
    <Scene>
      <Scene.Grid>
        <PanelBody
          alive={false}
          sub="— the session can't see the hooks"
          tally="hooks running: 0 of 2"
        />
        <Sync>
          <Sync.Chip>
            <Sync.Arrow aria-hidden="true">→</Sync.Arrow>
            sync
          </Sync.Chip>
        </Sync>
        <PanelBody
          alive
          sub="— one command wires every repository"
          tally="hooks running: 2 of 2"
        />
      </Scene.Grid>
      <Scene.Caption>
        Every hook still runs inside its own repository — the sync writes it
        into the folder the session starts in, so the edit checks and telemetry
        work again.
      </Scene.Caption>
    </Scene>
  );
}
