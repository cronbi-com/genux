import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXWordCloud, { type GenUXWord } from './GenUXWordCloud';
import { useI18n } from './useI18n';

export default function WordCloudDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [largest, setLargest] = useState<40 | 28 | 56>(40);
  const words: readonly GenUXWord[] = [
    { id: 'review', text: t('review'), value: 142 },
    { id: 'archive', text: t('archive'), value: 96 },
    { id: 'decision', text: t('decision'), value: 88 },
    { id: 'collection', text: t('collection'), value: 61 },
    { id: 'release', text: t('release'), value: 40 },
    { id: 'duplicate', text: t('duplicate'), value: 18 },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="WordCloud">
        <ExampleChoice
          label="Largest word (px)"
          value={largest}
          onChange={setLargest}
          options={[
            [40, '40'],
            [28, '28'],
            [56, '56'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="word-cloud-notes" title={t('What reviewers write about')}>
        <div className="genux-relation-example">
          <GenUXWordCloud
            title={t('Words in review notes')}
            description={t('Each word keeps its count; size alone never carries the number.')}
            words={words}
            maximumSize={largest}
            valueLabel={t('Count')}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
