import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXFlex from './GenUXFlex';
import GenUXCsvImport from './GenUXCsvImport';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import type { GenUXImportJob } from './GenUXCsvImport';
import ExamplePreview from './ExamplePreview';
const empty: GenUXImportJob = { id: 'empty', columns: [], rows: [], total: 0, problems: [] };

function BasicExample() {
  const { t } = useI18n();
  const [job, setJob] = useState(empty);
  const [busy, setBusy] = useState(false);
  const problems = [{ line: 3, column: t('Price'), reason: t('is not a number') }];
  const read = (file: { name: string }) =>
    setJob({
      id: file.name,
      fileName: file.name,
      total: 2,
      problems,
      columns: [
        { id: 'sku', label: 'sku', sample: 'A-100', target: 'code' },
        { id: 'title', label: 'title', sample: t('Desk lamp'), target: null },
        { id: 'price', label: 'price', sample: '320', target: 'price' },
      ],
      rows: [
        { line: 2, cells: ['A-100', t('Desk lamp'), '320'] },
        { line: 3, cells: ['A-101', t('Shopping bags'), 'x'] },
      ],
    });
  const apply = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setJob(current => ({ ...current, result: { added: 1, skipped: 0, failed: 1 } }));
    }, 800);
  };
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <GenUXCsvImport
        job={job}
        busy={busy}
        onPickFile={read}
        onApply={apply}
        onRetry={() => setJob(empty)}
        onMapColumn={(id, target) =>
          setJob({
            ...job,
            columns: job.columns.map(column => (column.id === id ? { ...column, target } : column)),
          })
        }
        targetFields={[
          { value: 'code', label: t('Product code'), required: true },
          { value: 'name', label: t('Product name'), required: true },
          { value: 'price', label: t('Price') },
        ]}
      />
      {!job.columns.length && (
        <div>
          <GenUXButton
            size="sm"
            fill="text"
            text={t('Use a sample file')}
            onClick={() => read({ name: 'products.csv' })}
          />
        </div>
      )}
    </GenUXFlex>
  );
}

function ErrorExample() {
  const { t } = useI18n();

  return (
    <GenUXCsvImport
      job={{ id: 'error', columns: [], rows: [], total: 0, problems: [] }}
      error={t('The file could not be read. Save it as UTF-8 and choose it again.')}
      targetFields={[]}
      onPickFile={() => {}}
      onMapColumn={() => {}}
      onApply={() => {}}
      onRetry={() => {}}
    />
  );
}

export default function CsvImportDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="csv-import-basic" title={t('From file to result')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="csv-import-error" title={t('Unreadable file')}>
        <ErrorExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
