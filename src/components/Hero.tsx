import { tasty } from '@tenphi/tasty';
import ButtonLink from './ui/ButtonLink';
import Link from './ui/Link';

const AVATAR_SIZE = 232;

const HeroEl = tasty({
  as: 'section',
  styles: {
    display: 'flex',
    flow: {
      '': 'row',
      '@mobile': 'column-reverse',
    },
    alignItems: {
      '': 'center',
      '@mobile': 'flex-start',
    },
    justifyContent: 'space-between',
    gap: {
      '': '4x 8x',
      '@tablet': '4x',
      '@mobile': '3x',
    },

    Content: {
      display: 'flex',
      flow: 'column',
      gap: {
        '': '3.5x',
        '@mobile': '2.5x',
      },
      flexGrow: 1,
      width: 'min 0',
    },
    Title: { preset: 'display', color: '#text' },
    Claim: { color: '#accent-text' },
    Bio: {
      preset: 't1',
      color: '#text-soft',
      width: 'max 72x',
    },
    Links: {
      display: 'flex',
      flow: 'row wrap',
      alignItems: 'center',
      gap: '1.5x 3x',
      preset: 't2',
    },
    // Wraps as one group under the button.
    Profiles: { display: 'flex', gap: '3x' },
    Avatar: {
      display: 'block',
      flexShrink: '0',
      width: {
        '': '29x',
        '@tablet': '22x',
        '@mobile': '14x',
      },
      height: 'auto',
      transform: 'scaleX(-1)',
    },
  },
  elements: {
    Content: 'div',
    Title: 'h1',
    Claim: 'span',
    Bio: 'p',
    Links: 'div',
    Profiles: 'div',
    Avatar: 'img',
  },
});

export default function Hero() {
  return (
    <HeroEl>
      <HeroEl.Content>
        <HeroEl.Title>
          Hey, I’m Andrey.{' '}
          <HeroEl.Claim>I build the tools products scale&nbsp;on.</HeroEl.Claim>
        </HeroEl.Title>
        <HeroEl.Bio>
          Principal UX/UI Engineer at{' '}
          <Link href="https://cube.dev">Cube Dev</Link>, based in Amsterdam. I
          made a styling engine (<Link href="https://tasty.style">Tasty</Link>),
          a color generator (
          <Link href="https://github.com/tenphi/glaze">Glaze</Link>), unified
          web behaviors (<Link href="https://uniaria.tenphi.me">UniAria</Link>)
          and a harness manager (
          <Link href="https://harnesspm.tenphi.me">harnesspm</Link>).
        </HeroEl.Bio>
        <HeroEl.Links>
          <ButtonLink href="/portfolio">See my projects</ButtonLink>
          <HeroEl.Profiles>
            <Link variant="action" href="https://github.com/tenphi">
              GitHub
            </Link>
            <Link
              variant="action"
              href="https://bsky.app/profile/tenphi.bsky.social"
            >
              Bluesky
            </Link>
            <Link variant="action" href="https://www.linkedin.com/in/tenphi">
              LinkedIn
            </Link>
          </HeroEl.Profiles>
        </HeroEl.Links>
      </HeroEl.Content>
      <HeroEl.Avatar
        src="/avatar-face.svg"
        alt="Cartoon portrait of Andrey"
        width={AVATAR_SIZE}
        height={AVATAR_SIZE}
      />
    </HeroEl>
  );
}
