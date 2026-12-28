import type { ComponentDoc } from './catalog';
export const rankBadgeComponent: ComponentDoc = {
  slug: 'rank-badge',
  title: 'Rank badge',
  summary: 'Show the sales rank of an item between two laurel branches.',
  antdComponent: 'Composition: Tag',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/tag/',
  whenToUse: [
    'Show a measured rank in a category or list.',
    'Link the badge to the ranking it comes from when that page exists.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'First place and others',
      description: 'The first place takes the gold tone; the number carries the meaning.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXRankBadge from '../src/react/GenUXRankBadge';
import '../src/styles/genux-rank-badge.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXRankBadge
        ranks={[
          { id: 'bags', label: t('Shopping bags'), rank: 1, total: 1240 },
          { id: 'office', label: t('Office supplies'), rank: 14, total: 8600 },
        ]}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'links',
      title: 'Linked ranks',
      description: 'On a narrow screen the badges stay in one row and scroll.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXRankBadge from '../src/react/GenUXRankBadge';
import '../src/styles/genux-rank-badge.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXRankBadge
        ranks={[
          { id: 'bags', label: t('Shopping bags'), rank: 1, href: '#rank-badge-links' },
          { id: 'office', label: t('Office supplies'), rank: 3, href: '#rank-badge-links' },
          { id: 'packaging', label: t('Packaging'), rank: 27, href: '#rank-badge-links' },
        ]}
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'ranks',
      type: 'GenUXRank[]',
      defaultValue: 'Required',
      description: 'ID, label, rank and optional total and link. An empty list renders nothing.',
    },
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Sales ranks',
      description: 'Accessible name of the list.',
    },
  ],
  accessibility: ['The rank is text, so the gold tone is never the only signal.'],
  notes: ['The host measures the ranks and decides how often they change.'],
};
