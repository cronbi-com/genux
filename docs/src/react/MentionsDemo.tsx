import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXMentions, { type GenUXMentionOption } from './GenUXMentions';
import { useI18n } from './useI18n';

export default function MentionsDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [note, setNote] = useState('');
  const [tagged, setTagged] = useState<readonly string[]>([]);
  const [prefix, setPrefix] = useState<'@' | '#'>('@');
  const [rows, setRows] = useState<3 | 2 | 5>(3);
  const people: readonly GenUXMentionOption[] = [
    { value: 'ayse', label: t('Ayşe'), detail: t('Design review') },
    { value: 'mehmet', label: t('Mehmet'), detail: t('Release quality') },
    { value: 'deniz', label: t('Deniz'), detail: t('Collection owner') },
    { value: 'archive', label: t('Archive team'), detail: t('Not available yet'), disabled: true },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Mentions">
        <ExampleChoice
          label="Opening character"
          value={prefix}
          onChange={setPrefix}
          options={[
            ['@', 'At sign for people'],
            ['#', 'Hash for topics'],
          ]}
        />
        <ExampleChoice
          label="Field height"
          value={rows}
          onChange={setRows}
          options={[
            [3, 'Three rows'],
            [2, 'Two rows'],
            [5, 'Five rows'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="mentions-note" title={t('Tag someone in a note')}>
        <div className="genux-mentions-example">
          <GenUXMentions
            label={t('Review note')}
            value={note}
            onChange={setNote}
            options={people}
            prefix={prefix}
            rows={rows}
            maxLength={280}
            placeholder={t('Describe what still needs a decision')}
            help={t('Tagging someone here notifies nobody in this local example.')}
            onMention={option => setTagged(list => [...new Set([...list, option.label])])}
          />
          <p>
            {tagged.length
              ? t('Tagged so far: {names}', { names: tagged.join(', ') })
              : t('Nobody tagged yet')}
          </p>
        </div>
      </ExamplePreview>
      <ExamplePreview id="mentions-validation" title={t('Guidance and validation')}>
        <div className="genux-mentions-example">
          <GenUXMentions
            label={t('Handover note')}
            value=""
            onChange={() => {}}
            options={people}
            error={t('Write at least one sentence before handing the record over.')}
          />
          <GenUXMentions
            label={t('Locked note')}
            value={t('This record is archived.')}
            onChange={() => {}}
            options={people}
            disabled
            help={t('Archived records keep their notes read-only.')}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
