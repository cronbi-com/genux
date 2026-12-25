import { useId, useState } from 'react';
import ChartFrame from './ChartFrame';
import { useStatFormat } from './StatPlot';
import { useI18n } from './useI18n';

export type GenUXWord = {
  /** Stable id, unique across the words. */
  id: string;
  /** The word itself, which is also its visible text. */
  text: string;
  /** How often the word occurs. */
  value: number;
  detail?: string;
};

export type GenUXWordCloudProps = {
  title: string;
  description: string;
  words: readonly GenUXWord[];
  valueLabel?: string;
  /** Smallest readable size in CSS pixels; the project floor is 14. */
  minimumSize?: number;
  /** Largest size in CSS pixels. */
  maximumSize?: number;
  emptyText?: string;
};

// Readable text never drops below the project floor, however small its count.
const FLOOR = 14;

function invalid(words: readonly GenUXWord[]) {
  const ids = new Set<string>();
  for (const word of words) {
    if (typeof word.id !== 'string' || !word.id.trim() || ids.has(word.id))
      return 'Every word needs a unique id.';
    ids.add(word.id);
    if (typeof word.text !== 'string' || !word.text.trim()) return 'Every word needs its text.';
    if (!Number.isFinite(word.value) || word.value < 0)
      return 'A count cannot be negative or unknown.';
  }
  return undefined;
}

/**
 * A word cloud whose words stay real text: each is a readable element in the document flow, sized
 * by its count and never below the project floor. The count of every word is published as a table
 * row, because size alone is a poor way to compare numbers.
 */
export default function GenUXWordCloud({
  title,
  description,
  words,
  valueLabel,
  minimumSize = FLOOR,
  maximumSize = 40,
  emptyText,
}: GenUXWordCloudProps) {
  const { t } = useI18n();
  const { number } = useStatFormat();
  const id = useId();
  const [choice, select] = useState(0);
  const issue = invalid(words);
  const total = words.reduce((sum, word) => sum + word.value, 0);
  const measured = !issue && words.length > 0 && total > 0;
  const ordered = measured ? [...words].sort((a, b) => b.value - a.value) : [];

  const columns = [
    { id: 'value', label: valueLabel ?? t('Count') },
    { id: 'share', label: t('Share') },
    ...(ordered.some(word => word.detail) ? [{ id: 'detail', label: t('Note') }] : []),
  ];
  const table = measured
    ? {
        rowHeading: t('Word'),
        columns,
        rows: ordered.map(word => ({
          label: word.text,
          cells: columns.map(column =>
            column.id === 'value'
              ? number(word.value)
              : column.id === 'share'
                ? `${number(Math.round(((100 * word.value) / total) * 10) / 10)}%`
                : (word.detail ?? t('Not recorded')),
          ),
        })),
      }
    : undefined;

  if (!measured)
    return (
      <ChartFrame title={title} description={description} table={table}>
        <div className="genux-line-state" role={issue ? 'alert' : 'status'}>
          {issue ? (
            <>
              <strong>{t('Chart data unavailable')}</strong>
              <span>{t(issue)}</span>
            </>
          ) : (
            (emptyText ?? t('No words recorded yet'))
          )}
        </div>
      </ChartFrame>
    );

  const floor = Math.max(FLOOR, minimumSize);
  const ceiling = Math.max(floor, maximumSize);
  const largest = ordered[0]?.value ?? 1;
  const smallest = ordered[ordered.length - 1]?.value ?? largest;
  const size = (value: number) =>
    largest === smallest
      ? floor
      : floor + ((ceiling - floor) * (value - smallest)) / (largest - smallest);
  const active = Math.min(ordered.length - 1, Math.max(0, choice));
  const row = table!.rows[active]!;

  return (
    <ChartFrame title={title} description={description} table={table}>
      <div className="genux-relation">
        <ul className="genux-word-cloud" aria-hidden="true">
          {ordered.map((word, index) => (
            <li
              key={word.id}
              className={active === index ? 'genux-word genux-word-active' : 'genux-word'}
              style={{ fontSize: `${Math.round(size(word.value))}px` }}
            >
              {word.text}
            </li>
          ))}
        </ul>
        <div
          role="radiogroup"
          aria-label={table!.rowHeading}
          className="genux-line-controls genux-relation-controls"
        >
          {table!.rows.map((item, index) => (
            <label key={item.label}>
              <input
                type="radio"
                name={id}
                checked={active === index}
                onChange={() => select(index)}
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
        <p role="status" aria-live="polite" aria-atomic="true" className="genux-relation-reading">
          {t('{part}: {values}', {
            part: row.label,
            values: table!.columns.map((c, i) => `${c.label} ${row.cells[i]}`).join(' · '),
          })}
        </p>
      </div>
    </ChartFrame>
  );
}
