import { tasty } from '@tenphi/tasty';
import { lilium } from '../data/music';
import ButtonLink from './ui/ButtonLink';
import Card from './ui/Card';
import Disclosure from './ui/Disclosure';
import Link from './ui/Link';

const Piece = tasty(Card, {
  as: 'article',
  styles: {
    display: 'grid',
    gridColumns: {
      '': 'minmax(0, 2fr) minmax(0, 3fr)',
      '@mobile | @tablet': 'minmax(0, 1fr)',
    },
    padding: 0,
    overflow: 'hidden',

    Cover: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4x',
      height: {
        '': 'min 48x',
        '@mobile | @tablet': 'min 32x',
      },
      color: '#accent-surface-text',
      fill: '#accent-surface',
    },
    Lily: {
      display: 'block',
      width: {
        '': '32x',
        '@mobile | @tablet': '25x',
      },
      height: 'auto',
    },
    // The stamens lie on the petals, in the cover's color.
    Stamens: {
      stroke: '#accent-surface',
      svgFill: '#accent-surface',
    },
    Text: {
      display: 'flex',
      flow: 'column',
      justifyContent: 'center',
      gap: '3x',
      padding: {
        '': '5x',
        '@mobile': '2.5x',
      },
    },
    Head: {
      display: 'flex',
      flow: 'column',
      gap: '1x',
    },
    Title: {
      preset: 'piece',
      color: '#text',
    },
    Subtitle: { preset: 't1', color: '#text-soft' },
    About: { preset: 't2', color: '#text', width: 'max 58x' },
    Credits: {
      display: 'flex',
      flow: 'column',
      gap: '.5x',
      preset: 't3',
      color: '#text-soft',
    },
    Role: { $: 'Credits dt', display: 'inline' },
    Name: {
      $: 'Credits dd',
      display: 'inline',
      margin: 0,
      color: '#text',
    },
  },
  elements: {
    Cover: 'div',
    Lily: 'svg',
    Stamens: 'g',
    Text: 'div',
    Head: 'header',
    Title: 'h3',
    Subtitle: 'p',
    About: 'p',
    Credits: 'dl',
  },
});

const Editions = tasty({
  as: 'div',
  styles: {
    display: 'grid',
    gridColumns: {
      '': 'minmax(0, 3fr) minmax(0, 2fr)',
      '@mobile | @tablet': 'minmax(0, 1fr)',
    },
    gap: '2.5x',
  },
});

const Edition = tasty(Card, {
  as: 'article',
  styles: {
    display: 'flex',
    flow: 'column',
    alignItems: 'flex-start',
    gap: '2x',

    Head: {
      display: 'flex',
      flow: 'column',
      gap: '.5x',
    },
    Title: { preset: 'h3', color: '#text' },
    Facts: { preset: 't3', color: '#text-soft' },
    About: { preset: 't2', color: '#text' },
    Details: {
      display: 'flex',
      flow: 'column',
      gap: '1x',
      margin: 0,
      padding: '1x top, 2.5x left',
      preset: 't2',
      color: '#text-soft',
    },
    Actions: {
      display: 'flex',
      margin: 'auto top',
      padding: '1x top',
    },
  },
  elements: {
    Head: 'header',
    Title: 'h4',
    Facts: 'p',
    About: 'p',
    Details: 'ul',
    Actions: 'div',
  },
});

const PETAL = 'M0 0C-9-9-8-22 0-30 8-22 9-9 0 0Z';
const STAMENS = [
  [5, -12],
  [-5, -12],
  [12, 3],
  [-12, 3],
  [7, 10],
  [-7, 10],
] as const;

function Lily() {
  return (
    <Piece.Lily viewBox="-34 -34 68 68" aria-hidden="true">
      <g fill="currentColor" opacity={0.45}>
        {[60, 180, 300].map((angle) => (
          <path key={angle} d={PETAL} transform={`rotate(${angle})`} />
        ))}
      </g>
      <g fill="currentColor">
        {[0, 120, 240].map((angle) => (
          <path key={angle} d={PETAL} transform={`rotate(${angle})`} />
        ))}
      </g>
      <Piece.Stamens strokeWidth={1}>
        {STAMENS.map(([x, y]) => (
          <g key={`${x},${y}`}>
            <path d={`M0 0 ${x} ${y}`} />
            <circle cx={x} cy={y} r={1.5} />
          </g>
        ))}
      </Piece.Stamens>
    </Piece.Lily>
  );
}

export default function MusicPiece() {
  const { title, subtitle, about, credits, guitar, choir } = lilium;

  return (
    <>
      <Piece>
        <Piece.Cover>
          <Lily />
        </Piece.Cover>
        <Piece.Text>
          <Piece.Head>
            <Piece.Title>{title}</Piece.Title>
            <Piece.Subtitle>{subtitle}</Piece.Subtitle>
          </Piece.Head>
          <Piece.About>{about}</Piece.About>
          <Piece.Credits>
            {credits.map(({ role, text, href }) => (
              <div key={role}>
                <dt>{role}:</dt>{' '}
                <dd>{href ? <Link href={href}>{text}</Link> : text}</dd>
              </div>
            ))}
          </Piece.Credits>
        </Piece.Text>
      </Piece>
      <Editions>
        <Edition>
          <Edition.Head>
            <Edition.Title>{guitar.title}</Edition.Title>
            <Edition.Facts>{guitar.facts.join(', ')}</Edition.Facts>
          </Edition.Head>
          <Edition.About>{guitar.about}</Edition.About>
          <Disclosure label="What’s in this edition">
            <Edition.Details>
              {guitar.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </Edition.Details>
          </Disclosure>
          {guitar.pdf && (
            <Edition.Actions>
              <ButtonLink href={guitar.pdf} download>
                Download the score (PDF)
              </ButtonLink>
            </Edition.Actions>
          )}
        </Edition>
        <Edition>
          <Edition.Head>
            <Edition.Title>{choir.title}</Edition.Title>
            <Edition.Facts>{choir.facts.join(', ')}</Edition.Facts>
          </Edition.Head>
          <Edition.About>{choir.about}</Edition.About>
          <Edition.Actions>
            <ButtonLink href={choir.href}>Listen on MuseScore</ButtonLink>
          </Edition.Actions>
        </Edition>
      </Editions>
    </>
  );
}
