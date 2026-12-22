import { tasty } from '@tenphi/tasty';
import ButtonLink from './ui/ButtonLink';

const Teaser = tasty({
  as: 'section',
  styles: {
    display: 'flex',
    flow: 'row wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '3x 6x',
    padding: {
      '': '5x',
      '@mobile': '3x',
    },
    radius: '$large-card-radius',
    fill: '#accent-tint-surface',

    Text: {
      display: 'flex',
      flow: 'column',
      gap: '1x',
    },
    Title: { preset: 'h2', color: '#text' },
    Note: { preset: 't1', color: '#text-soft' },
  },
  elements: { Text: 'div', Title: 'h2', Note: 'p' },
});

export default function HobbiesTeaser() {
  return (
    <Teaser>
      <Teaser.Text>
        <Teaser.Title>Off the clock</Teaser.Title>
        <Teaser.Note>I arrange music and take photos.</Teaser.Note>
      </Teaser.Text>
      <ButtonLink href="/hobbies">See my hobbies</ButtonLink>
    </Teaser>
  );
}
