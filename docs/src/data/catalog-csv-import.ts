import type { ComponentDoc } from './catalog';
export const csvImportComponent: ComponentDoc = {
  slug: 'csv-import',
  title: 'CSV import',
  summary: 'Match the columns of a file to fields, preview and import.',
  antdComponent: 'Composition: Upload, Steps and Select',
  category: 'Data workspace',
  sourceUrl: 'https://ant.design/components/upload/',
  whenToUse: [
    'Use it to bring many products or addresses in at once.',
    'Read, check and save the file in the host.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'From file to result',
      description:
        'A required field without a column stops the preview. One line fails and can be tried again.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXCsvImport from '../src/react/GenUXCsvImport';
import GenUXButton from '../src/react/GenUXButton';
import type { GenUXImportJob } from '../src/react/GenUXCsvImport';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-upload.css';
import '../src/styles/genux-steps.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-csv-import.css';

const empty: GenUXImportJob = { id: 'empty', columns: [], rows: [], total: 0, problems: [] };
export default function Example() {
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
    <GenUXProvider appearance="docs">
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
              columns: job.columns.map(column =>
                column.id === id ? { ...column, target } : column,
              ),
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
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'error',
      title: 'Unreadable file',
      description: 'The reason stays on the screen with a way to try again.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXCsvImport from '../src/react/GenUXCsvImport';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-upload.css';
import '../src/styles/genux-steps.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-csv-import.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXCsvImport
        job={{ id: 'error', columns: [], rows: [], total: 0, problems: [] }}
        error={t('The file could not be read. Save it as UTF-8 and choose it again.')}
        targetFields={[]}
        onPickFile={() => {}}
        onMapColumn={() => {}}
        onApply={() => {}}
        onRetry={() => {}}
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'job',
      type: 'GenUXImportJob',
      defaultValue: 'Required',
      description: 'What the host knows about the file: columns, first lines, problems and result.',
    },
    {
      property: 'targetFields',
      type: '{ value; label; required? }[]',
      defaultValue: 'Required',
      description: 'Fields a column may fill.',
    },
    {
      property: 'busy',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Locks the step while the host works.',
    },
    {
      property: 'error',
      type: 'string | null',
      defaultValue: 'undefined',
      description: 'Why the last step failed.',
    },
    {
      property: 'onPickFile',
      type: '(file: File) => void',
      defaultValue: 'Required',
      description: 'Hands the chosen file to the host.',
    },
    {
      property: 'onMapColumn',
      type: '(columnId: string, field: string | null) => void',
      defaultValue: 'Required',
      description: 'Reports a match; null leaves the column out.',
    },
    {
      property: 'onApply',
      type: '() => void',
      defaultValue: 'Required',
      description: 'Runs only from the preview.',
    },
    {
      property: 'onRetry',
      type: '() => void',
      defaultValue: 'Required',
      description: 'Starts again after an error or a partial result.',
    },
  ],
  accessibility: [
    'Each step moves the focus to its heading, and the preview is a real table that scrolls with the keyboard.',
  ],
  notes: [
    'The preview is a read-only table, because nothing is edited here. Line numbers are those of the file; the header is line 1.',
  ],
};
