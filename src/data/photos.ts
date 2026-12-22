import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos/*.jpg',
  { eager: true },
);

export interface Photo {
  /** The file's name in src/assets/photos. */
  id: string;
  title: string;
  alt: string;
  image: ImageMetadata;
}

function photo(id: string, title: string, alt: string): Photo {
  const file = files[`../assets/photos/${id}.jpg`];
  if (!file) throw new Error(`No photo "${id}" in src/assets/photos`);
  return { id, title, alt, image: file.default };
}

/** The gallery's rows on a wide screen. Photos in a row share its height. */
export const photoRows: Photo[][] = [
  [
    photo(
      'forest-creek',
      'Forest creek',
      'Low sun breaks through autumn trees above a stony creek.',
    ),
    photo(
      'torii-gates',
      'Torii gates',
      'Someone walks up stone steps through a tunnel of orange torii gates.',
    ),
  ],
  [
    photo(
      'waterfall',
      'Waterfall',
      'A waterfall in long exposure runs down dark, mossy rock.',
    ),
    photo(
      'bamboo-grove',
      'Bamboo grove',
      'Tall bamboo in the shade frames a bright clearing.',
    ),
    photo(
      'rocky-cove',
      'Rocky cove',
      'A person in a sun hat looks at the sea from between two cliffs.',
    ),
    photo(
      'forest-dusk',
      'Forest at dusk',
      'A gap between dark trees opens on a mountain in evening light.',
    ),
  ],
  [
    photo(
      'empty-pier',
      'Empty pier',
      'White benches on an empty pier under a cloudy sky, in black and white. Gulls sit on the railing.',
    ),
    photo(
      'flowering-tree',
      'Flowering tree',
      'A person in pink reaches up to a tree covered in red and pink flowers.',
    ),
  ],
  [
    photo(
      'string-lights',
      'String lights',
      'A string of warm round lights wraps a tree trunk at night.',
    ),
    photo(
      'wine-glass',
      'Wine glass',
      'A close-up of a wine glass, with orange and violet lights in the wine.',
    ),
  ],
  [
    photo(
      'pine-bark',
      'Pine bark',
      'A close-up of cracked pine bark in grey, orange and blue.',
    ),
    photo(
      'hydrangeas',
      'Hydrangeas',
      'A smiling person in sunglasses and a light blue dress stands in front of pink hydrangeas.',
    ),
    photo(
      'spring-blossom',
      'Spring blossom',
      'Blossoming branches against the light, with bright green leaves.',
    ),
  ],
  [
    photo(
      'resting-cat',
      'Resting cat',
      'A black cat lies on a patterned chair by a lace curtain and looks at the camera.',
    ),
    photo(
      'city-square',
      'City square',
      'Clouds over a city square lined with stone buildings and mansard roofs.',
    ),
  ],
  [
    photo(
      'window-blinds',
      'Window blinds',
      'Blurred city lights in blue and yellow behind window blinds.',
    ),
    photo(
      'cracked-statue',
      'Cracked statue',
      'A dark, cracked statue of a woman in front of a sunlit stone wall.',
    ),
    photo(
      'garden-fireworks',
      'Garden fireworks',
      'People watch fireworks from a garden lit in red.',
    ),
  ],
];
