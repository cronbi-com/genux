import { useId } from 'react';
import ChartFrame from './ChartFrame';
import { useI18n } from './useI18n';

export type PlotLabels = { title: string; description: string; emptyText?: string };
export type Measure = PlotLabels & { percent: number };
export type Series = PlotLabels & { data: readonly { label: string; value: number }[] };
type Plot =
  | ({ kind: 'gauge' | 'liquid' } & Measure)
  | ({ kind: 'radar' | 'rose' | 'radial-bar' } & Series)
  | ({ kind: 'pie'; donut?: boolean } & Series);
const point = (i: number, n: number, r: number) =>
  [120 + Math.sin((i * 2 * Math.PI) / n) * r, 120 - Math.cos((i * 2 * Math.PI) / n) * r].join(',');
export default function PolarPlot(props: Plot) {
  const { title, description, kind } = props;
  const { t } = useI18n();
  const id = useId().replace(/:/g, '');
  const single = 'percent' in props;
  const data = single ? [{ label: title, value: props.percent }] : props.data;
  const count = data.length;
  const max = data.reduce((m, d) => Math.max(m, d.value), 0);
  const total = data.reduce((s, d) => s + d.value, 0);
  const invalid =
    !count ||
    data.some(d => !Number.isFinite(d.value) || d.value < 0 || !d.label.trim()) ||
    new Set(data.map(d => d.label)).size !== count ||
    (kind === 'pie' && (!total || !Number.isFinite(total))) ||
    (kind === 'radar' && count < 3) ||
    (single && max > 100);
  if (invalid)
    return (
      <ChartFrame title={title} description={description}>
        <p role="status">{props.emptyText ?? t('No valid data to display')}</p>
      </ChartFrame>
    );
  const format = (v: number) => (single ? v + '%' : String(v));
  const radius = (value: number) => 96 * (value / (max || 1));
  const fill = (i: number) => 'url(#' + id + '-mark-' + i + ')';
  let offset = 0;
  return (
    <ChartFrame
      title={title}
      description={description}
      table={{
        rowHeading: t('Category'),
        columns: [{ id: 'value', label: t('Value') }],
        rows: data.map(d => ({ label: d.label, cells: [format(d.value)] })),
      }}
      legend={
        single
          ? undefined
          : data.map((d, i) => ({
              id: d.label,
              label: d.label + ' · ' + format(d.value),
              symbol: <span aria-hidden="true">{i + 1}.</span>,
            }))
      }
    >
      <div className="genux-polar">
        <svg aria-hidden="true" viewBox="0 0 240 240" focusable="false">
          <defs>
            <clipPath id={id + '-tank'}>
              <circle cx="120" cy="120" r="96" />
            </clipPath>
            {data.map((d, i) => (
              <pattern
                key={d.label}
                id={id + '-mark-' + i}
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
                patternTransform={'rotate(' + i * 37 + ')'}
              >
                <rect width="8" height="8" fill="currentColor" opacity=".12" />
                <path d="M0 0V8" stroke="currentColor" strokeWidth="3" />
              </pattern>
            ))}
          </defs>
          {kind === 'gauge' && (
            <g fill="none" stroke="currentColor">
              <path d="M24 144 A96 96 0 0 1 216 144" opacity=".2" strokeWidth="16" />
              <path
                d="M24 144 A96 96 0 0 1 216 144"
                pathLength="100"
                strokeDasharray={max + ' 100'}
                strokeWidth="16"
              />
              <path
                d="M120 144H38"
                strokeWidth="4"
                transform={'rotate(' + max * 1.8 + ' 120 144)'}
              />
            </g>
          )}
          {kind === 'liquid' && (
            <>
              <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="3" fill="none" />
              <rect
                x="24"
                y={216 - max * 1.92}
                width="192"
                height={max * 1.92}
                clipPath={'url(#' + id + '-tank)'}
                fill={fill(0)}
              />
            </>
          )}
          {kind === 'radar' && (
            <>
              <polygon
                points={data.map((_, i) => point(i, count, 96)).join(' ')}
                stroke="currentColor"
                fill="none"
                opacity=".35"
              />
              <polygon
                points={data.map((d, i) => point(i, count, radius(d.value))).join(' ')}
                stroke="currentColor"
                strokeWidth="2"
                fill={fill(0)}
              />
            </>
          )}
          {!single &&
            data.map(({ value, label }, i) => {
              const sector = kind === 'pie' ? value / total : 1 / count;
              const start = offset;
              offset += sector;
              const r = kind === 'rose' ? radius(value) : 96;
              const track = 96 / (count + 1);
              const ring = 96 - i * track;
              return (
                <g key={label}>
                  {(kind === 'pie' || kind === 'rose') &&
                    sector > 0 &&
                    r > 0 &&
                    (sector === 1 ? (
                      <circle cx="120" cy="120" r={r} fill={fill(i)} />
                    ) : (
                      <path
                        d={
                          'M120,120 L' +
                          point(start, 1, r) +
                          ' A' +
                          r +
                          ',' +
                          r +
                          ' 0 ' +
                          (sector > 0.5 ? 1 : 0) +
                          ' 1 ' +
                          point(offset, 1, r) +
                          ' Z'
                        }
                        stroke="currentColor"
                        fill={fill(i)}
                      />
                    ))}
                  {kind === 'radial-bar' && (
                    <g
                      transform="rotate(-90 120 120)"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={track * 0.65}
                    >
                      <circle cx="120" cy="120" r={ring} opacity=".12" />
                      <circle
                        cx="120"
                        cy="120"
                        r={ring}
                        pathLength="100"
                        strokeDasharray={100 * (value / (max || 1)) + ' 100'}
                      />
                    </g>
                  )}
                  {kind === 'radar' && (
                    <polyline
                      points={'120,120 ' + point(i, count, 96)}
                      stroke="currentColor"
                      opacity=".4"
                    />
                  )}
                  {kind !== 'radial-bar' && sector > 0 && count <= 12 && (
                    <text
                      x="0"
                      y="0"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="currentColor"
                      transform={
                        'translate(' +
                        point(kind === 'radar' ? start : start + sector / 2, 1, 111) +
                        ')'
                      }
                    >
                      {i + 1}
                    </text>
                  )}
                </g>
              );
            })}
          {kind === 'pie' && props.donut && (
            <circle cx="120" cy="120" r="52" className="genux-polar-hole" />
          )}
        </svg>
        {single && <strong>{format(max)}</strong>}
      </div>
    </ChartFrame>
  );
}
