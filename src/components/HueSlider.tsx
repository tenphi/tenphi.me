import { tasty, useRawCSS } from '@tenphi/tasty';

const DEFAULT_HUE = 210;

// 18 discrete hue steps for the JS-free version. Each step is the center of an
// equal segment across the 0–360 wheel: (i + 0.5) * 20 = 10, 30, … 350.
const STEPS = Array.from({ length: 18 }, (_, i) => i * 20 + 10);

const RAINBOW =
  'linear-gradient(to right, okhst(0 70% 60%), okhst(60 70% 60%), okhst(120 70% 60%), okhst(180 70% 60%), okhst(240 70% 60%), okhst(300 70% 60%), okhst(360 70% 60%))';

// UniAria's Slider. Its value is `--primary-hue` on the root element, which
// the thumb's place reads too: so every slider on the page moves together, and
// a saved hue is in place before the script runs.
const HueSliderEl = tasty({
  as: 'div',
  styles: {
    display: 'grid',
    hide: {
      '': false,
      // The radios below take over.
      '@media(scripting: none)': true,
    },
    gridColumns: 'minmax(0, 1fr) auto',
    gridAreas: {
      '': '"label output" "track track"',
      inline: '"track output"',
    },
    alignItems: 'center',
    gap: {
      '': '.5x 2x',
      inline: '2.5x',
    },
    width: '100%',

    '$knob-width': '4.5x',
    '$knob-height': '3x',

    Label: {
      gridArea: 'label',
      preset: 'label',
      color: '#text-soft',
    },
    Output: {
      gridArea: 'output',
      preset: {
        '': 'code / strong',
        inline: 'code-large / strong',
      },
      width: 'min 5ch',
      textAlign: 'right',
      fontVariantNumeric: 'tabular-nums',
    },

    // The scale: the thumb's center goes from one end to the other. As tall as
    // a comfortable touch target, and half a thumb short of the rail's ends.
    Track: {
      gridArea: 'track',
      position: 'relative',
      height: {
        '': '4x',
        inline: '5.5x',
      },
      margin: '0 ($knob-width / 2)',
      cursor: 'pointer',
    },
    // A thin plain rainbow rail. The thumb covers its rounded end caps.
    Rail: {
      $: 'Track::before',
      content: '""',
      position: 'absolute',
      inset: '((100% - 1.5x) / 2) (1bw - $knob-width / 2)',
      radius: 'round',
      image: RAINBOW,
    },

    // Like macOS sliders: at rest a solid white pill (in dark mode too); while
    // dragged it grows and turns into clear glass that shows the rainbow
    // through it, with a bright rim, some inner depth and a deeper shadow.
    Thumb: {
      recipe: 'glass',
      position: 'absolute',
      inset: '50% top, (100% * $primary-hue / 360) left',
      translate: '-50% -50%',
      width: '$knob-width',
      height: '$knob-height',
      radius: 'round',
      cursor: {
        '': 'grab',
        '@own(dragging)': 'grabbing',
      },
      '#glass-fill': {
        '': '#white',
        '@own(dragging)': '#white.15',
        '@own(dragging) & @dark': '#surface.3',
        // High contrast keeps it solid.
        '@high-contrast': '#white',
      },
      // The edge derives from white, so the rim stays bright even when the
      // fill is clear; half see-through on the dark glass, so it doesn't glare.
      '#glass-edge': {
        '': '#white',
        '@own(dragging) & @dark & !@high-contrast': '#white.5',
      },
      // Clear glass: a light blur that keeps the rainbow vivid.
      backdropFilter: {
        '': 'blur(0px) saturate(1)',
        '@own(dragging)': 'blur(.25x) saturate(1.6)',
      },
      // The same layers in both states, so they animate: a hairline that keeps
      // the white pill visible on a white card, the drop shadow, and the
      // glass's inner highlight (top) and inner shade (bottom).
      shadow: {
        '': '0 0 0 1bw #border, 0 .25x .75x #small-shadow, 0 0 0 #clear inset, 0 0 0 #clear inset',
        '@own(dragging)':
          '0 0 0 1bw #border, 0 .5x 1.5x #small-shadow, 0 1bw 1bw #white.6 inset, 0 -1bw 3bw #black.12 inset',
      },
      outline: {
        '': 'none',
        '@own(focus-visible)': '2bw solid #focus / 2bw',
      },
      scale: {
        '': '1',
        '@own(dragging)': '1.3',
        '@media(prefers-reduced-motion: reduce)': '1',
      },
      // Pressing springs it up quickly, with a slight overshoot; releasing
      // settles back more gently.
      '$knob-duration': {
        '': '200ms',
        '@own(dragging)': '150ms',
        '@media(prefers-reduced-motion: reduce)': '0ms',
      },
      '$knob-easing': {
        '': 'ease-out',
        '@own(dragging)': 'cubic-bezier(.3, 1.5, .5, 1)',
      },
      transition:
        'scale $knob-duration $knob-easing, ##glass-fill $knob-duration, ##glass-edge $knob-duration, shadow $knob-duration, backdrop-filter $knob-duration',
    },
    ThumbEdge: { $: 'Thumb::before', recipe: 'glass-edge' },
    // The real control, invisible over the thumb.
    Input: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      margin: 0,
      opacity: 0,
    },
  },
  elements: {
    Label: 'span',
    Output: 'output',
    Track: 'div',
    Thumb: 'div',
    Input: 'input',
  },
});

// Without JavaScript: a rainbow of radios, one per step. The checked one sets
// `--primary-hue` through the rules emitted below.
const HueSteps = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    flow: 'row',
    height: '4x',
    radius: 'round',
    image: RAINBOW,
    padding: '0 1x',

    Step: {
      flexGrow: 1,
      width: 'min 0',
      height: '100%',
      cursor: 'pointer',
    },
  },
  elements: { Step: 'input' },
});

interface HueSliderProps {
  /** Puts the value beside the track, for a slider named elsewhere. */
  inline?: boolean;
  /** The id of the text that names an inline slider. */
  labelledBy?: string;
}

export default function HueSlider({ inline, labelledBy }: HueSliderProps) {
  useRawCSS(
    STEPS.map(
      (hue) =>
        `:root:has(input[name="hue"][value="${hue}"]:checked){--primary-hue:${hue};}`,
    ).join('\n'),
  );

  return (
    <>
      <tp-slider
        data-hue-slider
        default-value={DEFAULT_HUE}
        max-value={360}
        labelled-by={labelledBy}
      >
        <HueSliderEl data-uni="slider" mods={{ inline }}>
          {!inline && <HueSliderEl.Label>Hue</HueSliderEl.Label>}
          <HueSliderEl.Output />
          <HueSliderEl.Track>
            <HueSliderEl.Thumb>
              <HueSliderEl.Input type="range" />
            </HueSliderEl.Thumb>
          </HueSliderEl.Track>
        </HueSliderEl>
      </tp-slider>
      <noscript>
        <HueSteps role="radiogroup" aria-label="Hue">
          {STEPS.map((hue) => (
            <HueSteps.Step
              key={hue}
              type="radio"
              name="hue"
              value={hue}
              aria-label={`${hue} degrees`}
              defaultChecked={hue === DEFAULT_HUE}
            />
          ))}
        </HueSteps>
      </noscript>
    </>
  );
}
