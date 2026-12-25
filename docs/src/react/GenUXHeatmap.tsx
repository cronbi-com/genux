import ChartFrame from './ChartFrame';
import { useI18n } from './useI18n';
import type { PlotLabels } from './PolarPlot';
export type GenUXHeatmapProps = PlotLabels & {
  columns: readonly string[];
  rows: readonly { label: string; values: readonly number[] }[];
};
export default function GenUXHeatmap({
  title,
  description,
  columns,
  rows,
  emptyText,
}: GenUXHeatmapProps) {
  const { t } = useI18n();
  const values = rows.flatMap(row => row.values);
  const low = values.reduce((m, v) => Math.min(m, v), Infinity);
  const high = values.reduce((m, v) => Math.max(m, v), -Infinity);
  const invalid =
    !columns.length ||
    !rows.length ||
    columns.some(label => !label.trim()) ||
    rows.some(row => !row.label.trim()) ||
    new Set(columns).size !== columns.length ||
    new Set(rows.map(r => r.label)).size !== rows.length ||
    rows.some(row => row.values.length !== columns.length) ||
    values.some(v => !Number.isFinite(v));
  return (
    <ChartFrame title={title} description={description}>
      {invalid ? (
        <p role="status">{emptyText ?? t('No valid data to display')}</p>
      ) : (
        <div className="genux-chart-table-scroll" role="region" aria-label={title} tabIndex={0}>
          <table className="genux-chart-table genux-heatmap">
            <caption>{t('Stronger shading indicates higher values')}</caption>
            <thead>
              <tr>
                <th scope="col">{t('Category')}</th>
                {columns.map(c => (
                  <th scope="col" key={c}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((v, i) => (
                    <td key={columns[i]}>
                      <span
                        aria-hidden="true"
                        style={{ opacity: 0.04 + 0.23 * ((v - low) / (high - low || 1)) }}
                      />
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </ChartFrame>
  );
}
