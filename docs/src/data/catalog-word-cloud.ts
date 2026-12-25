import type { ComponentDoc } from './catalog';
export const wordCloudComponent: ComponentDoc = {
  slug: 'word-cloud',
  title: 'WordCloud',
  summary:
    'Show which words occur most often, as real text that never falls below the readable floor and always carries its count.',
  antdComponent: 'Composition: native text and table',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/word-cloud',
  whenToUse: [
    'For a quick impression of what a body of text is about, before anyone reads the detail.',
    'When the ranking matters more than the exact counts, which the table still publishes.',
    'Use a bar chart when the counts must be compared, because size is a poor way to compare numbers.',
  ],
  examples: [
    {
      id: 'notes',
      title: 'What reviewers write about',
      description:
        'Every word is real text in the document flow, sized between the readable floor and the chosen maximum. The table publishes each count and share, because size alone cannot be compared reliably.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXWordCloud, { type GenUXWord } from '../src/react/GenUXWordCloud';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart-relation.css';

export default function Example({ maximumSize = 40 }: { maximumSize?: number } = {}) {
  const { t } = useI18n();
  const words: readonly GenUXWord[] = [
    { id: 'review', text: t('review'), value: 142 },
    { id: 'archive', text: t('archive'), value: 96 },
    { id: 'duplicate', text: t('duplicate'), value: 18 },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-relation-example">
        <GenUXWordCloud
          title={t('Words in review notes')}
          description={t('Each word keeps its count; size alone never carries the number.')}
          words={words}
          maximumSize={maximumSize}
          valueLabel={t('Count')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXWordCloud renders text rather than a drawing, so every word stays selectable and searchable. The smallest size is clamped to the project floor of 14 CSS pixels.',
  api: [
    {
      property: 'words',
      type: 'readonly GenUXWord[]',
      defaultValue: 'Required',
      description:
        'Words with a unique id, their text, a finite count that is not negative and an optional note. The list is ordered by count before it is rendered.',
    },
    {
      property: 'minimumSize / maximumSize',
      type: 'number / number',
      defaultValue: '14 / 40',
      description:
        'Smallest and largest size in CSS pixels. A smaller minimum than the project floor of 14 is raised back to it.',
    },
    {
      property: 'title / description',
      type: 'string / string',
      defaultValue: 'Required',
      description: 'What the cloud shows and how to read it; both reach the published table.',
    },
    {
      property: 'valueLabel / emptyText',
      type: 'string / string',
      defaultValue: 'Localized text',
      description:
        'Heading of the count column, and the text shown when no word has been recorded.',
    },
  ],
  accessibility: [
    'Every word is a table row with its count and its share, ordered from the most frequent word down.',
    'No word is rendered below 14 CSS pixels, whatever its count, so the smallest word stays readable.',
    'One radio per word moves the reading from the keyboard; the read word is underlined and weighted, not only resized.',
    'The cloud itself is hidden from assistive technology, because the same words are already in the table in a useful order.',
  ],
  notes: [
    'The cloud is text in the document flow, not a canvas, so words stay selectable, searchable and translatable.',
    'Words are laid out in order of count and wrap like text. There is no random placement to reproduce.',
    'Size is a rough signal. The count beside each word is the honest reading, which is why it is always published.',
  ],
};
