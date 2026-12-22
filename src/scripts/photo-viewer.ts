/**
 * Opens the gallery's photos in a UniAria Dialog. Each photo is a link to its
 * large version, so without this script the browser just opens the file.
 */
import { dialog } from '@uniaria/core/dialog';
import { defineElement, type UniElement } from '@uniaria/elements';

type Viewer = UniElement<typeof dialog>;

const photos = () =>
  Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-photo]'));

let index = 0;

/** Shows the photo at `next`, counting on from the other end past the last. */
function show(viewer: Viewer, next: number) {
  const links = photos();
  index = (next + links.length) % links.length;
  const link = links[index]!;

  const picture = viewer.querySelector<HTMLImageElement>(
    '[data-element="Picture"]',
  )!;
  picture.src = link.href;
  picture.alt = link.querySelector('img')!.alt;
  viewer.querySelector('[data-element="Title"]')!.textContent =
    link.dataset.photo!;
  viewer.querySelector('[data-element="Count"]')!.textContent =
    `${index + 1} of ${links.length}`;

  // Has the next photo ready.
  new Image().src = links[(index + 1) % links.length]!.href;
}

document.addEventListener('click', (event) => {
  const target = event.target as Element;
  const viewer = document.querySelector<Viewer>('[data-photo-viewer]');
  if (!viewer) return;

  const step = target.closest<HTMLElement>('[data-step]');
  if (step) {
    show(viewer, index + Number(step.dataset.step));
    return;
  }

  // The dialog fills the screen, so a press beside the photo is its "outside".
  if (target.matches('dialog, [data-element="Stage"]')) {
    viewer.close();
    return;
  }

  const link = target.closest<HTMLAnchorElement>('a[data-photo]');
  // A click with a modifier opens a tab or a window, as on any link.
  const isPlain = !(
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
  if (link && isPlain) {
    event.preventDefault();
    show(viewer, photos().indexOf(link));
    viewer.open();
  }
});

document.addEventListener('keydown', (event) => {
  const viewer = document.querySelector<Viewer>('[data-photo-viewer]');
  if (!viewer?.isOpen) return;
  if (event.key === 'ArrowRight') show(viewer, index + 1);
  if (event.key === 'ArrowLeft') show(viewer, index - 1);
});

defineElement(dialog, { prefix: 'tp' });
