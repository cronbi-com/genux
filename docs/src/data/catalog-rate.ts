import type { ComponentDoc } from './catalog';
export const rateComponent: ComponentDoc = {
  slug: 'rate',
  title: 'Rate',
  summary:
    'Collect or show a score on a short scale. The stars are never the only carrier of the value: the score and its meaning stay in text.',
  antdComponent: 'Rate',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/rate/',
  whenToUse: [
    'For a quick subjective score, such as how useful a review or a delivery was.',
    'To show a recorded average, as a read-only score beside the number it summarizes.',
    'Use a Radio group when each step needs its own explanation in the page, not in a tooltip.',
  ],
  examples: [
    {
      id: 'score',
      title: 'Rate this review',
      description:
        'The caller owns the score. Choosing a star updates it immediately; the current score, the scale and the meaning of the step are announced as text.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXRate from '../src/react/GenUXRate';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-rate.css';

export default function Example({
  count = 5,
  allowHalf = false,
}: { count?: number; allowHalf?: boolean } = {}) {
  const { t } = useI18n();
  const [score, setScore] = useState(0);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-rate-example">
        <GenUXRate
          label={t('How useful was this review?')}
          value={score}
          onChange={setScore}
          count={count}
          allowHalf={allowHalf}
          descriptions={[
            t('Unusable'),
            t('Needs work'),
            t('Acceptable'),
            t('Good'),
            t('Excellent'),
          ]}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'half',
      title: 'Half steps and clearing',
      description:
        'A half step is a real value, so 3.5 is reported as 3.5 and keeps the lower step’s meaning. Choosing the current score again clears it back to no score.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXRate from '../src/react/GenUXRate';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-rate.css';

export default function Example() {
  const { t } = useI18n();
  const [score, setScore] = useState(3.5);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-rate-example">
        <GenUXRate
          allowHalf
          label={t('Delivery experience')}
          value={score}
          onChange={setScore}
          descriptions={[
            t('Unusable'),
            t('Needs work'),
            t('Acceptable'),
            t('Good'),
            t('Excellent'),
          ]}
        />
        <p>{t('Choosing the current score again clears it.')}</p>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'read-only',
      title: 'A recorded score',
      description:
        'A read-only score is announced but cannot be changed, and a closed rating stays readable while reporting that no score exists.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXRate from '../src/react/GenUXRate';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-rate.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-rate-example">
        <GenUXRate
          readOnly
          label={t('Average of 128 reviews')}
          value={4}
          onChange={() => {}}
        />
        <GenUXRate
          disabled
          label={t('Rating is closed for this record')}
          value={0}
          onChange={() => {}}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXRate wraps installed native Ant Design Rate. Native stars, half steps and keyboard control stay intact; GenUX owns the visible label, the readable score and the step meanings.',
  api: [
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description:
        'Visible label that also names the radio group, so the scale is never an unnamed row of stars.',
    },
    {
      property: 'value / onChange',
      type: 'number / (value: number) => void',
      defaultValue: 'Required',
      description:
        'The controlled score, where 0 means no score yet. A value outside the scale is clamped rather than rendered as an impossible score.',
    },
    {
      property: 'count',
      type: 'number',
      defaultValue: '5',
      description: 'How many steps the scale offers. A non-positive value falls back to five.',
    },
    {
      property: 'allowHalf / allowClear',
      type: 'boolean / boolean',
      defaultValue: 'false / true',
      description:
        'Half steps make 3.5 a real value. Clearing lets someone undo a score by choosing it again; it is unavailable in read-only mode.',
    },
    {
      property: 'descriptions',
      type: 'readonly string[]',
      defaultValue: 'undefined',
      description:
        'One meaning per whole step, lowest first. The meaning is shown as text beside the score, not only in a hover tooltip; a half step keeps the lower step’s meaning.',
    },
    {
      property: 'readOnly / disabled',
      type: 'boolean / boolean',
      defaultValue: 'false / false',
      description:
        'A read-only score is announced but cannot be changed. A disabled rating reports that no score exists and takes no focus.',
    },
  ],
  nativeApi: [
    {
      property: 'value / onChange / onHoverChange',
      type: 'number / (value) => void / (value) => void',
      defaultValue: 'Controlled by GenUX',
      description:
        'Native controlled score and hover preview. GenUX shows the hovered step as text so a pointer preview is also available without a pointer.',
    },
    {
      property: 'count / allowHalf / allowClear',
      type: 'number / boolean / boolean',
      defaultValue: '5 / false / true',
      description:
        'Native scale length, half steps and clear-on-repeat behavior, passed through unchanged.',
    },
    {
      property: 'tooltips',
      type: '(TooltipProps | string)[]',
      defaultValue: 'From descriptions',
      description:
        'Native per-step tooltip. GenUX also renders the same meaning as text, so the tooltip is a convenience rather than the only source.',
    },
    {
      property: 'keyboard / disabled',
      type: 'boolean / boolean',
      defaultValue: 'true / false',
      description:
        'Native arrow-key control stays on. A disabled scale loses its tab stop, as native Rate requires.',
    },
  ],
  accessibility: [
    'The visible label names the group; each star is a radio with its position and the scale length, so a screen reader reads “3 of 5”.',
    'Arrow keys change the score and Enter confirms the focused star. Keyboard and pointer produce the same value, including half steps.',
    'Every star keeps a 32 px target and the scale wraps instead of shrinking below it. The score and its meaning are text, never colour alone.',
    'A read-only score is still announced. Reduced motion removes the star transition without delaying the announced value.',
  ],
  notes: [
    'Examples use local state. Nothing is submitted, averaged or stored; the “average of 128 reviews” is sample text.',
    'The hovered step is reported as text, so the preview a pointer user sees is also available to everyone else.',
    'Only this documentation route loads the Rate stylesheet. No Storybook approval or new GenUX decision is implied.',
  ],
};
