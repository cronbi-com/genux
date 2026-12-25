import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXRate from './GenUXRate';
import { useI18n } from './useI18n';

export default function RateDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [score, setScore] = useState(0);
  const [detail, setDetail] = useState(3.5);
  const [steps, setSteps] = useState<5 | 3 | 10>(5);
  const [half, setHalf] = useState<'whole' | 'half'>('whole');
  const descriptions = [t('Unusable'), t('Needs work'), t('Acceptable'), t('Good'), t('Excellent')];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Rate">
        <ExampleChoice
          label="Scale"
          value={steps}
          onChange={setSteps}
          options={[
            [5, 'Five steps'],
            [3, 'Three steps'],
            [10, 'Ten steps'],
          ]}
        />
        <ExampleChoice
          label="Steps"
          value={half}
          onChange={setHalf}
          options={[
            ['whole', 'Whole steps only'],
            ['half', 'Allow half steps'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="rate-score" title={t('Rate this review')}>
        <div className="genux-rate-example">
          <GenUXRate
            label={t('How useful was this review?')}
            value={score}
            onChange={setScore}
            count={steps}
            allowHalf={half === 'half'}
            descriptions={steps === 5 ? descriptions : undefined}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="rate-half" title={t('Half steps and clearing')}>
        <div className="genux-rate-example">
          <GenUXRate
            allowHalf
            label={t('Delivery experience')}
            value={detail}
            onChange={setDetail}
            descriptions={descriptions}
          />
          <p>{t('Choosing the current score again clears it.')}</p>
        </div>
      </ExamplePreview>
      <ExamplePreview id="rate-read-only" title={t('A recorded score')}>
        <div className="genux-rate-example">
          <GenUXRate
            readOnly
            label={t('Average of 128 reviews')}
            value={4}
            onChange={() => {}}
            descriptions={descriptions}
          />
          <GenUXRate
            disabled
            label={t('Rating is closed for this record')}
            value={0}
            onChange={() => {}}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
