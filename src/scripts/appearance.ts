/**
 * The appearance controls: theme, contrast and hue.
 *
 * UniAria gives them their behavior, as `tp-*` elements over markup the server
 * already rendered. The theme and the contrast live in the radios themselves:
 * the CSS reads them with `:has()`, so they work without this script too. The
 * hue is `--primary-hue` on the root element.
 *
 * Listeners sit on the document, and the elements upgrade by themselves, so
 * nothing needs binding again when Astro's router swaps the page.
 */
import { configure } from '@uniaria/core/dom';
import { popover } from '@uniaria/core/popover';
import { createLocalStorage } from '@uniaria/core/preferences';
import { radio } from '@uniaria/core/radio';
import { radioGroup } from '@uniaria/core/radio-group';
import { slider } from '@uniaria/core/slider';
import { defineElement, type UniElement } from '@uniaria/elements';

type HueSlider = UniElement<typeof slider>;

const HUE_KEY = 'hue-preference';
/** The radios' names and the keys their choices are saved under. */
const RADIO_KEYS: Record<string, string> = {
  theme: 'theme-preference',
  highContrast: 'high-contrast-preference',
};

const storage = createLocalStorage();
const root = document.documentElement;

const hueSliders = () =>
  document.querySelectorAll<HueSlider>('tp-slider[data-hue-slider]');

function currentHue() {
  return Number(getComputedStyle(root).getPropertyValue('--primary-hue'));
}

/** Shows the hue on every slider: the topbar's and the home page's. */
function syncSliders(hue: number) {
  for (const element of hueSliders()) {
    element.formatOptions = {
      style: 'unit',
      unit: 'degree',
      unitDisplay: 'narrow',
    };
    element.value = hue;
  }
}

/** Turns the tab icon with the palette. */
function syncFavicon(hue: number) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
    '<text x="2" y="26" font-size="28" font-family="system-ui, sans-serif" ' +
    `font-weight="700" fill="oklch(0.62 0.17 ${hue})">t</text></svg>`;
  document
    .querySelector('[data-favicon]')
    ?.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(svg)}`);
}

/** Brings the controls of a page that was just loaded or swapped in to life. */
function setUp() {
  // Opens the panel while there's no script; UniAria handles the press now.
  document
    .querySelector('[data-uni-part="popover-trigger"]')
    ?.removeAttribute('popovertarget');

  const hue = currentHue();
  syncSliders(hue);
  if (storage.get(HUE_KEY) !== null) syncFavicon(hue);
}

const isHueSlider = (target: EventTarget | null) =>
  target instanceof Element && target.matches('tp-slider[data-hue-slider]');

document.addEventListener('valuechange', (event) => {
  if (!isHueSlider(event.target)) return;
  const hue = (event as CustomEvent<number>).detail;
  root.style.setProperty('--primary-hue', String(hue));
  syncSliders(hue);
});

document.addEventListener('valuecommit', (event) => {
  if (!isHueSlider(event.target)) return;
  const hue = (event as CustomEvent<number>).detail;
  storage.set(HUE_KEY, String(hue));
  syncFavicon(hue);
});

document.addEventListener('change', ({ target }) => {
  if (!(target instanceof HTMLInputElement) || target.type !== 'radio') return;
  const key = RADIO_KEYS[target.name];
  if (key) storage.set(key, target.value);
});

setUp();
document.addEventListener('astro:after-swap', setUp);

// The panel's CSS places it (`position-area`), so UniAria only links it to
// its button.
configure({ positioning: 'css' });
for (const definition of [popover, radioGroup, radio, slider]) {
  defineElement(definition as typeof popover, { prefix: 'tp' });
}
