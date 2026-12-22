import { tasty } from '@tenphi/tasty';
import {
  IconAccessible,
  IconBrain,
  IconBrandGithub,
  IconPalette,
} from '@tabler/icons-react';
import CookbookLogo from './CookbookLogo';
import HarnesspmLogo from './HarnesspmLogo';
import TastyLogo from './TastyLogo';

const SIZE = 48;

const Icon = tasty({
  as: 'span',
  styles: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: '0',
    width: '6x',
    height: '6x',
    color: '#accent-text',

    Image: {
      display: 'block',
      width: '6x',
      height: '6x',
      objectFit: 'contain',
      radius: true,
    },
    LightImage: {
      display: 'block',
      hide: { '': false, '@dark': true },
      width: '6x',
      height: '6x',
    },
    DarkImage: {
      display: 'block',
      hide: { '': true, '@dark': false },
      width: '6x',
      height: '6x',
    },
    // A one-color image, painted with the icon's color.
    Mask: {
      display: 'block',
      width: '6x',
      height: '6x',
      fill: '#current',
      mask: '$mask-image center / contain no-repeat',
    },
  },
  elements: {
    Image: 'img',
    LightImage: 'img',
    DarkImage: 'img',
    Mask: 'span',
  },
});

const icons = {
  accessible: IconAccessible,
  brain: IconBrain,
  cookbook: CookbookLogo,
  github: IconBrandGithub,
  harnesspm: HarnesspmLogo,
  palette: IconPalette,
  tasty: TastyLogo,
};

/**
 * A name from `icons`, an image's path, a `mask:` path for a one-color image,
 * or an image for each scheme.
 */
export type ProjectIconSource = string | { light: string; dark: string };

export default function ProjectIcon({ icon }: { icon: ProjectIconSource }) {
  if (typeof icon === 'object') {
    return (
      <Icon>
        <Icon.LightImage src={icon.light} alt="" width={SIZE} height={SIZE} />
        <Icon.DarkImage src={icon.dark} alt="" width={SIZE} height={SIZE} />
      </Icon>
    );
  }

  if (icon.startsWith('mask:')) {
    return (
      <Icon tokens={{ '$mask-image': `url(${icon.slice('mask:'.length)})` }}>
        <Icon.Mask />
      </Icon>
    );
  }

  if (icon.startsWith('/')) {
    return (
      <Icon>
        <Icon.Image src={icon} alt="" width={SIZE} height={SIZE} />
      </Icon>
    );
  }

  const Drawing = icons[icon as keyof typeof icons] ?? IconBrandGithub;
  return (
    <Icon>
      <Drawing size={SIZE} stroke={1.5} aria-hidden="true" />
    </Icon>
  );
}
