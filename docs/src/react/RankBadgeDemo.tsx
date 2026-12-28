import { useI18n } from './useI18n';
import GenUXRankBadge from './GenUXRankBadge';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();

  return (
    <GenUXRankBadge
      ranks={[
        { id: 'bags', label: t('Shopping bags'), rank: 1, total: 1240 },
        { id: 'office', label: t('Office supplies'), rank: 14, total: 8600 },
      ]}
    />
  );
}

function LinksExample() {
  const { t } = useI18n();

  return (
    <GenUXRankBadge
      ranks={[
        { id: 'bags', label: t('Shopping bags'), rank: 1, href: '#rank-badge-links' },
        { id: 'office', label: t('Office supplies'), rank: 3, href: '#rank-badge-links' },
        { id: 'packaging', label: t('Packaging'), rank: 27, href: '#rank-badge-links' },
      ]}
    />
  );
}

export default function RankBadgeDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="rank-badge-basic" title={t('First place and others')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="rank-badge-links" title={t('Linked ranks')}>
        <LinksExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
