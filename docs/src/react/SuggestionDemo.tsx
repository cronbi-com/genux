import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXXProvider from './GenUXXProvider';
import GenUXSuggestion, { type GenUXSuggestionItem } from './GenUXSuggestion';
import { useI18n } from './useI18n';

export default function SuggestionDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [draft, setDraft] = useState('');
  const [chosen, setChosen] = useState<string>();
  const [trigger, setTrigger] = useState<'/' | '>'>('/');
  const commands: readonly GenUXSuggestionItem[] = [
    {
      value: 'summarize',
      label: t('Summarize the record'),
      detail: t('Three sentences at most'),
    },
    {
      value: 'review',
      label: t('Ask for a review'),
      detail: t('Names the open sections'),
      children: [
        { value: 'review-design', label: t('Design review') },
        { value: 'review-release', label: t('Release review') },
      ],
    },
    { value: 'translate', label: t('Translate to Turkish') },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <GenUXXProvider>
        <ExampleSettings title="Suggestion">
          <ExampleChoice
            label="Opening character"
            value={trigger}
            onChange={setTrigger}
            options={[
              ['/', 'Slash opens the commands'],
              ['>', 'Greater-than opens the commands'],
            ]}
          />
        </ExampleSettings>
        <ExamplePreview id="suggestion-commands" title={t('Suggest a command while writing')}>
          <div className="genux-suggestion-example">
            <GenUXSuggestion
              label={t('Message')}
              value={draft}
              onChange={setDraft}
              onSubmit={() => setDraft('')}
              items={commands}
              trigger={trigger}
              placeholder={t('Write a message, or start with a command')}
              onCommand={item => {
                setChosen(item.label);
                setDraft(`${item.label} `);
              }}
            />
            <p>
              {chosen
                ? t('Chosen command: {command}', { command: chosen })
                : t('No command chosen yet. Opening the list changes nothing.')}
            </p>
          </div>
        </ExamplePreview>
      </GenUXXProvider>
    </GenUXProvider>
  );
}
