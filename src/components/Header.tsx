import { tasty } from '@tenphi/tasty';
import AppearanceSettings from './AppearanceSettings';

const AVATAR_SIZE = 34;

const NAV = [
  { href: '/portfolio', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/hobbies', label: 'Hobbies' },
];

const StickyContainer = tasty({
  as: 'div',
  styles: {
    // The bar slides away on the way down the page and returns on the way up.
    // It stays while its popover is open, which is anchored to it.
    inset: {
      _: '0 top',
      '@supports(container-type: scroll-state) & @(scroll-state(scrolled: block-end))':
        '-12x top',
      ':has(:popover-open)': '0 top',
    },
    position: 'sticky',
    '$inset-transition': '.5s',
    transition: 'inset',
    zIndex: 100,
    width: {
      '': 'initial 100% $max-width',
      '@mobile': '(100% + 2x)',
    },
    margin: {
      '': '0 auto',
      '@mobile': '-1x',
    },
    padding: {
      '': '2x 0',
      '@mobile': '1x 0',
    },

    // The topbar's frosted blur, on a layer under the bar.
    // - A `backdrop-filter` only samples what's right behind its element and
    //   mirrors it at the edges, so content crossing the bar's edge would show
    //   hard cuts. This layer reaches 3x past the bar on every side, so it
    //   sees that content, and its mask cuts it back to the bar's pill (the
    //   content box: the 3x padding minus the 3x reach).
    // - It sits here, beside the header, not inside it: the header has a view
    //   transition name, which makes it a backdrop root, so a blur inside it
    //   couldn't see the page.
    // - On phones it reaches only up and down. The gutter beside the bar is 1x
    //   there, and a layer reaching past the viewport scrolls the page
    //   sideways.
    Backdrop: {
      $: '&::before',
      content: '""',
      position: 'absolute',
      // The header's box (the container's padding), grown by 3x.
      inset: {
        '': '-1x -3x',
        '@mobile': '-2x 0',
      },
      padding: {
        '': '3x',
        '@mobile': '3x 0',
      },
      radius: '(4x + 3x)',
      pointerEvents: 'none',
      mask: 'linear-gradient(white, white) content-box',
      backdropFilter: {
        '': 'blur(1.5x)',
        '@high-contrast': 'none',
      },
    },
  },
});

const HeaderEl = tasty({
  as: 'header',
  styles: {
    recipe: 'glass',
    viewTransitionName: 'header',
    display: 'flex',
    flow: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1x',
    radius: '4x',
    padding: {
      '': '.75x .75x .75x 1.75x',
      '@mobile': '.75x .75x .75x 1.25x',
    },
    shadow: '0 .5x 2x #shadow',
    '#glass-fill': {
      '': '#card.7',
      '@high-contrast': '#card',
    },
    // The bar is translucent, so its edge derives from the opaque card and
    // stays a solid line over whatever scrolls underneath.
    '#glass-edge': '#card',

    Edge: { $: '&::before', recipe: 'glass-edge' },

    SiteName: {
      display: 'flex',
      flow: 'row',
      alignItems: 'center',
      gap: '1.25x',
      height: 'min 5.5x',
      preset: 't2 / strong',
      color: '#text',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
    },
    // Only the avatar fits beside the links on a phone.
    Name: {
      hide: {
        '': false,
        '@mobile': true,
      },
    },
    Avatar: {
      display: 'block',
      flexShrink: '0',
      width: '4.25x',
      height: '4.25x',
    },
    Menu: {
      display: 'flex',
      flow: 'row',
      alignItems: 'center',
      gap: {
        '': '.5x',
        '@mobile': '0',
      },
    },
    NavLink: {
      display: 'flex',
      alignItems: 'center',
      height: 'min 5.5x',
      padding: {
        '': '0 1.75x',
        '@mobile': '0 1.25x',
      },
      radius: 'round',
      preset: {
        '': 'nav',
        '@own([aria-current])': 'nav / strong',
      },
      color: {
        '': '#text-soft',
        '@own(:hover | [aria-current])': '#text',
      },
      fill: {
        '': '#clear',
        '@own([aria-current])': '#accent-tint-surface',
      },
      textDecoration: 'none',
      transition: 'color, fill',
    },
  },
  elements: {
    SiteName: 'a',
    Name: 'span',
    Avatar: 'img',
    Menu: 'div',
    NavLink: 'a',
  },
});

export default function Header({ path }: { path: string }) {
  const current = path.replace(/\/$/, '');

  return (
    <StickyContainer>
      <HeaderEl>
        <HeaderEl.SiteName href="/" aria-label="Andrey Yamanov, home">
          <HeaderEl.Avatar
            src="/avatar-face.svg"
            alt=""
            width={AVATAR_SIZE}
            height={AVATAR_SIZE}
          />
          <HeaderEl.Name>Andrey Yamanov</HeaderEl.Name>
        </HeaderEl.SiteName>
        <HeaderEl.Menu>
          <nav aria-label="Main" style={{ display: 'contents' }}>
            {NAV.map(({ href, label }) => (
              <HeaderEl.NavLink
                key={href}
                href={href}
                aria-current={
                  current === href
                    ? 'page'
                    : current.startsWith(`${href}/`)
                      ? 'true'
                      : undefined
                }
              >
                {label}
              </HeaderEl.NavLink>
            ))}
          </nav>
          <AppearanceSettings />
        </HeaderEl.Menu>
      </HeaderEl>
    </StickyContainer>
  );
}
