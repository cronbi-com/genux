import { useEffect, useId, useRef, useState } from 'react';
import GenUXButton from './GenUXButton';
import { GenUXSelect } from './GenUXControls';
import { GenUXAlert } from './GenUXFeedback';
import GenUXSteps from './GenUXSteps';
import GenUXUpload from './GenUXUpload';
import { useI18n } from './useI18n';

export type GenUXImportColumn = Readonly<{
  /** Header of the column in the file. */
  id: string;
  label: string;
  sample?: string;
  /** The field it fills; null leaves the column out. */
  target: string | null;
}>;
export type GenUXImportProblem = Readonly<{
  /** Line number in the file, the header being line 1. */
  line: number;
  column?: string;
  reason: string;
}>;
export type GenUXImportJob = Readonly<{
  /** Changes with every new file. */
  id: string;
  fileName?: string;
  /** Empty until the host has read the file. */
  columns: readonly GenUXImportColumn[];
  /** First lines, in the order of `columns`. */
  rows: readonly Readonly<{ line: number; cells: readonly string[] }>[];
  /** All lines of data in the file. */
  total: number;
  problems: readonly GenUXImportProblem[];
  /** Present once the host has applied the file. */
  result?: Readonly<{ added: number; skipped: number; failed: number }>;
}>;
export type GenUXCsvImportProps = {
  job: GenUXImportJob;
  targetFields: readonly Readonly<{ value: string; label: string; required?: boolean }>[];
  busy?: boolean;
  error?: string | null;
  /** The host reads the file; the component never opens or sends it. */
  onPickFile: (file: File) => void;
  onMapColumn: (columnId: string, field: string | null) => void;
  onApply: () => void;
  /** Starts again after an error or for the lines that failed. */
  onRetry: () => void;
};

/** File, columns, preview, result. The preview cannot be skipped. */
export default function GenUXCsvImport({
  job,
  targetFields,
  busy = false,
  error,
  onPickFile,
  onMapColumn,
  onApply,
  onRetry,
}: GenUXCsvImportProps) {
  const { t, locale } = useI18n();
  const id = useId();
  const [previewed, setPreviewed] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const format = new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US');
  const taken = job.columns.flatMap(column => column.target ?? []);
  const missing = targetFields.filter(field => field.required && !taken.includes(field.value));
  const doubled = targetFields.filter(
    field => taken.indexOf(field.value) !== taken.lastIndexOf(field.value),
  );
  const unmatched = missing.length > 0 || doubled.length > 0;
  const step = job.result
    ? 3
    : !job.columns.length
      ? 0
      : previewed === job.id && !unmatched
        ? 2
        : 1;
  useEffect(() => {
    if (first.current) first.current = false;
    else heading.current?.focus();
  }, [step]);
  const steps = [t('Upload the file'), t('Match the columns'), t('Preview'), t('Result')];
  const used = job.columns.filter(column => column.target);
  const fieldName = (value: string | null) =>
    targetFields.find(field => field.value === value)?.label ?? value;
  const problems = job.problems.length > 0 && (
    <div className="genux-import-problems">
      <h4>{t('Problems in the file')}</h4>
      <ul role="list">
        {job.problems.map((problem, index) => (
          <li key={index}>
            {problem.column
              ? t('Line {line}, {column}: {reason}', {
                  line: problem.line,
                  column: problem.column,
                  reason: problem.reason,
                })
              : t('Line {line}: {reason}', { line: problem.line, reason: problem.reason })}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <section className="genux-import" aria-label={t('Import from a CSV file')} aria-busy={busy}>
      <GenUXSteps
        label={t('Import from a CSV file')}
        current={step}
        items={steps.map(title => ({ key: title, title }))}
      />
      <h3 ref={heading} tabIndex={-1}>
        {steps[step]}
      </h3>
      {job.fileName && step > 0 && <p>{job.fileName}</p>}
      {error && (
        <GenUXAlert
          status="error"
          title={error}
          action={
            <GenUXButton
              size="sm"
              fill="outline"
              text={t('Try again')}
              disabled={busy}
              onClick={() => onRetry()}
            />
          }
        />
      )}
      {step === 0 && (
        <GenUXUpload
          key={job.id}
          label={t('Choose a CSV file')}
          accept=".csv,text/csv"
          disabled={busy}
          onFilesChange={files => {
            if (files[0]) onPickFile(files[0]);
          }}
        />
      )}
      {step === 1 && (
        <>
          <ul className="genux-import-columns" role="list">
            {job.columns.map((column, index) => (
              <li key={column.id}>
                <div>
                  <label htmlFor={`${id}-${index}`}>{column.label}</label>
                  {column.sample && (
                    <span className="genux-import-muted">
                      {t('Example: {value}', { value: column.sample })}
                    </span>
                  )}
                </div>
                <GenUXSelect
                  id={`${id}-${index}`}
                  value={column.target ?? ''}
                  disabled={busy}
                  onChange={next => onMapColumn(column.id, next || null)}
                  options={[
                    { value: '', label: t('Leave out') },
                    ...targetFields.map(field => ({
                      value: field.value,
                      label: field.required
                        ? t('{name} (required)', { name: field.label })
                        : field.label,
                      // One field takes one column.
                      disabled: field.value !== column.target && taken.includes(field.value),
                    })),
                  ]}
                />
              </li>
            ))}
          </ul>
          <p id={`${id}-missing`} role="status" data-problem={unmatched || undefined}>
            {doubled.length > 0
              ? t('Matched more than once: {names}', {
                  names: doubled.map(field => field.label).join(', '),
                })
              : missing.length > 0
                ? t('Still to match: {names}', {
                    names: missing.map(field => field.label).join(', '),
                  })
                : ''}
          </p>
          <div className="genux-import-actions">
            <GenUXButton
              text={t('Preview')}
              disabled={busy || unmatched}
              aria-describedby={`${id}-missing`}
              onClick={() => setPreviewed(job.id)}
            />
          </div>
        </>
      )}
      {step === 2 && (
        <>
          <p>
            {t('First {shown} of {total} lines', {
              shown: format.format(job.rows.length),
              total: format.format(job.total),
            })}
          </p>
          <div
            className="genux-import-table"
            role="region"
            aria-label={t('Preview')}
            // A wide table scrolls with the arrow keys.
            tabIndex={0}
          >
            <table>
              <thead>
                <tr>
                  <th scope="col">{t('Line number')}</th>
                  {used.map(column => (
                    <th key={column.id} scope="col">
                      {fieldName(column.target)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {job.rows.map(row => (
                  <tr key={row.line}>
                    <th scope="row">{row.line}</th>
                    {used.map(column => (
                      <td key={column.id}>{row.cells[job.columns.indexOf(column)]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {problems}
          <div className="genux-import-actions">
            <GenUXButton
              fill="outline"
              text={t('Back')}
              disabled={busy}
              onClick={() => setPreviewed(null)}
            />
            <GenUXButton
              text={t('Import the lines')}
              state={busy ? 'loading' : undefined}
              onClick={() => {
                if (!busy) onApply();
              }}
            />
          </div>
        </>
      )}
      {step === 3 && job.result && (
        <>
          <GenUXAlert
            status={job.result.failed ? 'warning' : 'success'}
            title={t('{added} added, {skipped} skipped, {failed} failed', {
              added: format.format(job.result.added),
              skipped: format.format(job.result.skipped),
              failed: format.format(job.result.failed),
            })}
          />
          {problems}
          {!error && (
            <div className="genux-import-actions">
              <GenUXButton
                fill="outline"
                text={
                  job.result.failed ? t('Try the failed lines again') : t('Import another file')
                }
                disabled={busy}
                onClick={() => onRetry()}
              />
            </div>
          )}
        </>
      )}
    </section>
  );
}
