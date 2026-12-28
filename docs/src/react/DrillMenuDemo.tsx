import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXFlex from './GenUXFlex';
import GenUXButton from './GenUXButton';
import GenUXDrillMenu from './GenUXDrillMenu';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState('');
  const items = [
    {
      id: 'home',
      label: t('Home and garden'),
      children: [
        {
          id: 'kitchen',
          label: t('Kitchen'),
          children: [
            { id: 'bottles', label: t('Bottles') },
            { id: 'pans', label: t('Pans') },
          ],
        },
        { id: 'garden', label: t('Garden') },
      ],
    },
    { id: 'office', label: t('Office supplies') },
  ];
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <div>
        <GenUXButton text={t('All categories')} onClick={() => setOpen(true)} />
      </div>
      <p role="status">{chosen && t('Chosen: {name}', { name: chosen })}</p>
      <GenUXDrillMenu
        open={open}
        onOpenChange={setOpen}
        title={t('Categories')}
        items={items}
        onSelect={setChosen}
      />
    </GenUXFlex>
  );
}

function LoadingExample() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <div>
        <GenUXButton fill="outline" text={t('Open while loading')} onClick={() => setOpen(true)} />
      </div>
      <GenUXDrillMenu
        open={open}
        onOpenChange={setOpen}
        loading
        title={t('Categories')}
        items={[]}
        onSelect={() => {}}
      />
    </GenUXFlex>
  );
}

export default function DrillMenuDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="drill-menu-basic" title={t('Three levels')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="drill-menu-loading" title={t('While categories load')}>
        <LoadingExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
