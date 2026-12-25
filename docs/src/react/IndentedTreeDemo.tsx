import ExamplePreview from './ExamplePreview';
import GenUXIndentedTree from './GenUXIndentedTree';
import { GraphPage, GraphSection } from './GraphDemoSection';
import { useI18n } from './useI18n';

function IndentedTreeExamples() {
  const { t } = useI18n();
  return (
    <>
      <GraphSection
        id="indented-tree-folders"
        eyebrow={t('01 · Folders')}
        title={t('Folders and files')}
        text={t(
          'The button beside a folder opens and closes it. Closed folders stay in the table.',
        )}
      >
        <ExamplePreview id="indented-tree-folders" title={t('Folders and files')}>
          <GenUXIndentedTree
            title={t('Project folder')}
            defaultExpandLevel={2}
            data={{
              id: 'project',
              label: t('Project'),
              children: [
                {
                  id: 'plans',
                  label: t('Plans'),
                  children: [
                    { id: 'budget', label: t('Budget') },
                    { id: 'calendar', label: t('Calendar') },
                  ],
                },
                {
                  id: 'photos',
                  label: t('Photos'),
                  children: [
                    { id: 'front', label: t('Shop front') },
                    {
                      id: 'inside',
                      label: t('Inside'),
                      children: [{ id: 'till', label: t('Till area') }],
                    },
                  ],
                },
                { id: 'contract', label: t('Contract') },
              ],
            }}
          />
        </ExamplePreview>
      </GraphSection>
      <GraphSection
        id="indented-tree-categories"
        eyebrow={t('02 · Kinds')}
        title={t('Categories with a kind')}
        text={t('A mark and the legend tell the items apart without color.')}
      >
        <ExamplePreview id="indented-tree-categories" title={t('Categories with a kind')}>
          <GenUXIndentedTree
            title={t('Product categories')}
            kinds={[
              { id: 'group', label: t('Category') },
              { id: 'item', label: t('Product') },
            ]}
            data={{
              id: 'home',
              label: t('Household'),
              kind: 'group',
              children: [
                {
                  id: 'kitchen',
                  label: t('Kitchen'),
                  detail: t('42 products'),
                  kind: 'group',
                  children: [
                    { id: 'kettle', label: t('Kettle'), kind: 'item' },
                    { id: 'pan', label: t('Pan'), kind: 'item' },
                  ],
                },
                { id: 'garden', label: t('Garden'), detail: t('18 products'), kind: 'group' },
              ],
            }}
          />
        </ExamplePreview>
      </GraphSection>
    </>
  );
}

export default function IndentedTreeDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  return (
    <GraphPage documentation={documentation}>
      <IndentedTreeExamples />
    </GraphPage>
  );
}
