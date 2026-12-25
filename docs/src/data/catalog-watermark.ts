import type { ComponentDoc } from './catalog';
export const watermarkComponent: ComponentDoc = {
  slug: 'watermark',
  title: 'Watermark',
  summary:
    'Paint a short status or an owner over an area, with the same meaning stated in a sentence so it never lives only in pixels.',
  antdComponent: 'Watermark',
  category: 'Feedback',
  sourceUrl: 'https://ant.design/components/watermark/',
  whenToUse: [
    'To mark a draft, an internal copy or a sample so the status travels with a screenshot.',
    'To make a shared copy traceable to the person or team that received it.',
    'A watermark discourages casual sharing; it does not protect a record. Keep the real rule in the service.',
  ],
  examples: [
    {
      id: 'draft',
      title: 'Mark a draft',
      description:
        'Up to three short lines repeat across the area. The note above states the same thing in a sentence, so a screen reader and a printed page both keep the status.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXWatermark from '../src/react/GenUXWatermark';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-watermark.css';

export default function Example({ gap = 120 }: { gap?: number } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-watermark-example">
        <GenUXWatermark
          lines={[t('Draft'), t('Do not distribute')]}
          note={t('This record is a draft and must not be distributed.')}
          gap={[gap, gap]}
        >
          <article className="genux-watermark-card">
            <h3>{t('Collection review')}</h3>
            <p>{t('Three sections are waiting for a decision before this record is shared.')}</p>
          </article>
        </GenUXWatermark>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'owner',
      title: 'Mark the owner of a copy',
      description:
        'Naming the holder of a copy makes a leak traceable without hiding the content. The mark stays behind the text and never blocks a pointer or a caret.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXWatermark from '../src/react/GenUXWatermark';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-watermark.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-watermark-example">
        <GenUXWatermark
          lines={[t('GenUX Studio'), t('Sample copy')]}
          note={t('This copy is traceable to GenUX Studio.')}
        >
          <article className="genux-watermark-card">
            <h3>{t('Release notes')}</h3>
            <p>{t('A shared copy keeps its origin visible on screen and in a printout.')}</p>
          </article>
        </GenUXWatermark>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'none',
      title: 'No watermark',
      description:
        'An empty set of lines paints nothing and says so, instead of leaving an invisible overlay that suggests a mark is present.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXWatermark from '../src/react/GenUXWatermark';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-watermark.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-watermark-example">
        <GenUXWatermark lines={[]} note={t('This record is published.')}>
          <article className="genux-watermark-card">
            <h3>{t('Published record')}</h3>
            <p>{t('An empty mark paints nothing and says so, instead of a blank overlay.')}</p>
          </article>
        </GenUXWatermark>
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXWatermark wraps installed native Ant Design Watermark and adds one requirement: the painted status must also exist as a sentence. Native repetition, rotation and overlay behavior stay intact.',
  api: [
    {
      property: 'lines',
      type: 'readonly string[]',
      defaultValue: 'Required',
      description:
        'Up to three short lines. Blank entries are dropped, and an empty result paints nothing rather than an invisible overlay.',
    },
    {
      property: 'note',
      type: 'string',
      defaultValue: 'Required',
      description:
        'The same meaning in a sentence, shown above the area and linked to it. This is what keeps the status readable for assistive technology.',
    },
    {
      property: 'gap',
      type: '[number, number]',
      defaultValue: '[120, 120]',
      description:
        'Horizontal and vertical space between repeats, in CSS pixels. A larger gap keeps long content readable.',
    },
    {
      property: 'rotate',
      type: 'number',
      defaultValue: '-22',
      description: 'Angle of the painted text in degrees. 0 keeps the lines horizontal.',
    },
    {
      property: 'children',
      type: 'ReactNode',
      defaultValue: 'Required',
      description:
        'The marked area. The mark is painted behind it and never intercepts a pointer, a caret or keyboard focus.',
    },
  ],
  nativeApi: [
    {
      property: 'content / image',
      type: 'WatermarkContent | WatermarkContent[] / string',
      defaultValue: 'From lines',
      description:
        'Native painted text or image. GenUX passes only text, so a mark never depends on a remote asset.',
    },
    {
      property: 'font',
      type: 'WatermarkFont',
      defaultValue: '14 px, weight 400',
      description:
        'Native font of the painted text. GenUX fixes the size at the project floor of 14 CSS pixels and keeps the weight at 400.',
    },
    {
      property: 'gap / rotate / zIndex',
      type: '[number, number] / number / number',
      defaultValue: '[120, 120] / -22 / native',
      description:
        'Native repetition, angle and stacking. The overlay keeps the native stacking so it stays behind dialogs and popups.',
    },
    {
      property: 'inherit / onRemove',
      type: 'boolean / () => void',
      defaultValue: 'Native defaults',
      description:
        'Native inheritance into nested portals and the removal hook. GenUX does not claim the mark is tamper proof.',
    },
  ],
  accessibility: [
    'The painted mark is decorative pixels. The linked note carries the same meaning, so the status survives a screen reader, a printout and colour loss.',
    'The overlay never intercepts a pointer, a caret or keyboard focus; the marked content stays fully usable.',
    'The painted text keeps the project floor of 14 CSS pixels and a 400 weight, like every other readable surface.',
    'An empty set of lines reports that no mark is present rather than leaving an invisible overlay behind.',
  ],
  notes: [
    'A watermark is a deterrent, not a protection. The examples neither encrypt, restrict nor track anything.',
    'Only text marks are supported, so a mark never waits on a remote image or fails silently when one is blocked.',
    'Only this documentation route loads the Watermark stylesheet. No Storybook approval or new GenUX decision is implied.',
  ],
};
