import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXVenn, { type GenUXVennSet } from './GenUXVenn';
import { useI18n } from './useI18n';

export default function VennDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [count, setCount] = useState<2 | 3>(3);
  const sets: readonly GenUXVennSet[] = [
    { id: 'design', label: t('Design reviewers'), items: ['Ayşe', 'Deniz', 'Mert', 'Selin'] },
    { id: 'release', label: t('Release reviewers'), items: ['Deniz', 'Mert', 'Kaan'] },
    { id: 'content', label: t('Content reviewers'), items: ['Selin', 'Mert', 'Ece'] },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Venn">
        <ExampleChoice
          label="Sets"
          value={count}
          onChange={setCount}
          options={[
            [3, 'Three sets'],
            [2, 'Two sets'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="venn-reviewers" title={t('Who reviews what')}>
        <div className="genux-relation-example">
          <GenUXVenn
            title={t('Reviewers by area')}
            description={t('Every region is counted from the actual members of each set.')}
            sets={sets.slice(0, count)}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
