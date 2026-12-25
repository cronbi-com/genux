import { useId, type ReactNode } from 'react';
import { useI18n } from './useI18n';

// Presentation only. A plot owns its data shape, validation and drawing.
type ChartFrameProps = {
  title: string;
  description: string;
  legend?: readonly { id: string; label: string; symbol: ReactNode }[];
  table?: {
    rowHeading: string;
    columns: readonly { id: string; label: string }[];
    rows: readonly { label: string; cells: readonly string[] }[];
  };
  tableSummary?: string;
  children: ReactNode;
};

export default function ChartFrame({
  title,
  description,
  legend,
  table,
  tableSummary,
  children,
}: ChartFrameProps) {
  const { t } = useI18n();
  const id = useId();
  const values = table && (
    <div
      className="genux-chart-table-scroll"
      role="region"
      tabIndex={0}
      aria-labelledby={id + '-table'}
    >
      <table className="genux-chart-table">
        <caption id={id + '-table'}>{t('{title} values', { title })}</caption>
        <thead>
          <tr>
            <th scope="col">{table.rowHeading}</th>
            {table.columns.map(col => (
              <th key={col.id} scope="col" className="genux-chart-numeric">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i}>
              <th scope="row">{row.label}</th>
              {table.columns.map((col, j) => (
                <td key={col.id} className="genux-chart-numeric">
                  {row.cells[j]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <figure
      className="genux-chart"
      aria-labelledby={id + '-name'}
      aria-describedby={id + '-description'}
    >
      <figcaption className="genux-chart-caption">
        <span className="genux-chart-title" id={id + '-name'}>
          {title}
        </span>
        <span className="genux-chart-description" id={id + '-description'}>
          {description}
        </span>
      </figcaption>
      {legend?.length ? (
        <ul className="genux-chart-legend" aria-label={t('Legend')}>
          {legend.map(({ id: seriesId, label, symbol }) => (
            <li className="genux-chart-legend-item" key={seriesId}>
              {symbol}
              <span>{label}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {children}
      {tableSummary && values ? (
        <details className="genux-chart-details">
          <summary>{tableSummary}</summary>
          {values}
        </details>
      ) : (
        values
      )}
    </figure>
  );
}
