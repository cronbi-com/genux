import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXSankey, { type GenUXSankeyLink, type GenUXSankeyNode } from './GenUXSankey';
import { useI18n } from './useI18n';

export default function SankeyDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const nodes: readonly GenUXSankeyNode[] = [
    { id: 'opened', label: t('Opened records') },
    { id: 'review', label: t('In review') },
    { id: 'decided', label: t('Decided') },
    { id: 'archived', label: t('Archived') },
    { id: 'waiting', label: t('Still waiting') },
  ];
  const links: readonly GenUXSankeyLink[] = [
    { from: 'opened', to: 'review', value: 320 },
    { from: 'opened', to: 'waiting', value: 110 },
    { from: 'review', to: 'decided', value: 240 },
    { from: 'review', to: 'archived', value: 80 },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="sankey-records" title={t('Where the records went')}>
        <div className="genux-relation-example">
          <GenUXSankey
            title={t('Records through review')}
            description={t('Every flow carries its amount from one stage to the next.')}
            nodes={nodes}
            links={links}
            valueLabel={t('Records')}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
