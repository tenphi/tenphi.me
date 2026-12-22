import { tasty } from '@tenphi/tasty';
import Container from './ui/Container';
import Link from './ui/Link';

const LINKS = [
  { href: '/rss.xml', label: 'RSS' },
  { href: 'https://t.me/tenphi', label: 'Telegram' },
  { href: 'https://bsky.app/profile/tenphi.bsky.social', label: 'Bluesky' },
  { href: 'https://github.com/tenphi/tenphi.me', label: 'Site source' },
];

const FooterEl = tasty({
  as: 'footer',
  styles: {
    display: 'flex',
    flow: 'row wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1x 4x',
    preset: 'nav',
    padding: '0 0 2x',
    color: '#text-soft',

    Links: {
      display: 'flex',
      flow: 'row wrap',
      gap: '0 3x',
    },
  },
  elements: { Links: 'nav' },
});

export default function Footer() {
  return (
    <Container>
      <FooterEl>
        <span>&copy; 2026 Andrey Yamanov</span>
        <FooterEl.Links aria-label="Elsewhere">
          {LINKS.map(({ href, label }) => (
            // The feed isn't a page, so the router leaves it to the browser.
            <Link
              key={href}
              variant="action"
              href={href}
              data-astro-reload={href.startsWith('/') ? '' : undefined}
            >
              {label}
            </Link>
          ))}
        </FooterEl.Links>
      </FooterEl>
    </Container>
  );
}
