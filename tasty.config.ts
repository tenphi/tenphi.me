import { colorTokens } from './src/config/theme';

export default {
  tokens: [
    ...Object.keys(colorTokens),

    '#page',
    '#card',
    '#scrollbar-thumb',
    '#scrollbar-track',
    '$gap',
    '$radius',
    '$large-card-radius',
    '#glass-fill',
    '#glass-edge',
    '$glass-edge-lift',
    '$glass-edge-shade',
    '$glass-fill-shade',
    '$max-width',
    '$prose-width',
    '$font',
    '$monospace-font',
    '$default-font-size',
    '$default-line-height',
    '$default-font-weight',
    '$content-width',
  ],

  states: ['@mobile', '@tablet', '@desktop', '@dark', '@high-contrast'],

  recipes: ['glass', 'glass-edge', 'glass-accent'],

  presets: [
    'display',
    'h1',
    'h2',
    'h3',
    'piece',
    'lead',
    't1',
    't2',
    'prose',
    't3',
    'nav',
    'code',
    'code-small',
    'code-block',
    'code-large',
    'label',
  ],
};
