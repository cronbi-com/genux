import type { ComponentDoc } from './catalog';
export const vennComponent: ComponentDoc = {
  slug: 'venn',
  title: 'Venn',
  summary:
    'Show what two or three sets share, counted from their actual members rather than from supplied overlap sizes.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/venn',
  whenToUse: [
    'When membership overlaps and the interesting question is who belongs to more than one set.',
    'When two or three sets are enough; more cannot be drawn honestly with circles.',
    'Use a table when the exact membership matters more than the shape of the overlap.',
  ],
  examples: [
    {
      id: 'reviewers',
      title: 'Who reviews what',
      description:
        'Region sizes are counted from the supplied members, so the diagram cannot disagree with the data. Each region publishes how many members it holds and exactly which they are.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXVenn, { type GenUXVennSet } from '../src/react/GenUXVenn';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart-relation.css';

export default function Example() {
  const { t } = useI18n();
  const sets: readonly GenUXVennSet[] = [
    { id: 'design', label: t('Design reviewers'), items: ['Ayşe', 'Deniz', 'Mert'] },
    { id: 'release', label: t('Release reviewers'), items: ['Deniz', 'Mert', 'Kaan'] },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-relation-example">
        <GenUXVenn
          title={t('Reviewers by area')}
          description={t('Every region is counted from the actual members of each set.')}
          sets={sets}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXVenn counts every region from the supplied members. The circles are a fixed arrangement; only the counted regions carry meaning, and they are published as a table.',
  api: [
    {
      property: 'sets',
      type: 'readonly GenUXVennSet[]',
      defaultValue: 'Required',
      description:
        'Two or three sets, each with a unique id, a readable name and its actual members. A fourth set shows an explanation instead of a diagram.',
    },
    {
      property: 'title / description',
      type: 'string / string',
      defaultValue: 'Required',
      description: 'What the diagram shows and how to read it; both reach the published table.',
    },
    {
      property: 'emptyText',
      type: 'string',
      defaultValue: 'Localized text',
      description: 'Replaces the empty presentation when no member has been recorded.',
    },
  ],
  accessibility: [
    'Every region is a table row naming exactly which sets it belongs to, with its member count, its share and the members themselves.',
    'One radio per region moves the reading from the keyboard, and the circles of that region are highlighted together.',
    'The sets differ by outline style as well as by fill, and each is named in the legend with its own size.',
    'The drawing is hidden from assistive technology; an overlap never has to be interpreted as a shape.',
  ],
  notes: [
    'The chart uses native SVG in the current GenUX theme; no plotting library is added.',
    'Overlap sizes are counted, never supplied, so the picture and the numbers cannot drift apart.',
    'The circles are equally sized and fixed in place. Area is not proportional here, which is why every count is published.',
  ],
};
