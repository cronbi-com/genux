import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import GenUXButton from './GenUXButton';
import { useI18n } from './useI18n';

export type GenUXCalendarProps = {
  /** Civil date in YYYY-MM-DD format. */
  value: string;
  onSelect: (date: string) => void;
  defaultMode?: 'month' | 'year';
  disabledDate?: (date: string) => boolean;
  weekStartsOn?: 0 | 1;
  events?: Readonly<Record<string, readonly string[]>>;
};
const iso = (date: Date) => date.toISOString().slice(0, 10);
const dateOf = (year: number, month: number, day: number) => new Date(Date.UTC(year, month, day));
function shift(date: Date, months: number) {
  const year = date.getUTCFullYear(),
    month = date.getUTCMonth() + months;
  return dateOf(year, month, Math.min(date.getUTCDate(), dateOf(year, month + 1, 0).getUTCDate()));
}
export default function GenUXCalendar({
  value,
  onSelect,
  defaultMode = 'month',
  disabledDate,
  weekStartsOn,
  events,
}: GenUXCalendarProps) {
  const { locale, t } = useI18n();
  const region = locale === 'tr' ? 'tr-TR' : 'en-US';
  const start = weekStartsOn ?? (locale === 'tr' ? 1 : 0);
  const heading = useId();
  const [mode, setMode] = useState(defaultMode);
  const [cursor, setCursor] = useState(value);
  const table = useRef<HTMLTableElement>(null);
  const restoreFocus = useRef(false);
  useEffect(() => setCursor(value), [value]);
  useLayoutEffect(() => {
    if (restoreFocus.current)
      table.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
    restoreFocus.current = false;
  }, [cursor, mode]);
  // UTC arithmetic keeps calendar days independent of the viewer's time zone and DST.
  const current = new Date(cursor + 'T00:00:00Z');
  const year = current.getUTCFullYear(),
    month = current.getUTCMonth();
  if (!Number.isFinite(year) || year < 1000 || year > 9999 || iso(current) !== cursor)
    return <span>{t('Invalid calendar date')}</span>;
  const yearView = mode === 'year';
  const width = yearView ? 3 : 7;
  const offset = yearView ? 0 : (dateOf(year, month, 1).getUTCDay() - start + 7) % 7;
  const count = yearView ? 12 : dateOf(year, month + 1, 0).getUTCDate();
  const period = yearView ? 12 : 1;
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(region, { ...options, timeZone: 'UTC' });
  const header = format({ month: 'long', year: 'numeric' });
  const full = format({ dateStyle: 'full' });
  const short = format({ month: 'short' });
  const weekday = format({ weekday: 'short' });
  const weekdayName = format({ weekday: 'long' });
  const move = (next: Date, focus = false) => {
    if (next.getUTCFullYear() < 1000 || next.getUTCFullYear() > 9999) return;
    const key = iso(next);
    if (key === cursor) return;
    restoreFocus.current = focus;
    setCursor(key);
  };
  const keyDown = (event: KeyboardEvent<HTMLButtonElement>, date: Date, col: number) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const steps: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -width,
      ArrowDown: width,
      Home: -col,
      End: width - col - 1,
    };
    if (event.key === 'PageDown' || event.key === 'PageUp') {
      event.preventDefault();
      move(shift(date, (event.shiftKey ? 12 : period) * (event.key === 'PageDown' ? 1 : -1)), true);
    } else if (Object.hasOwn(steps, event.key)) {
      event.preventDefault();
      const step = steps[event.key];
      move(yearView ? shift(date, step) : dateOf(year, month, date.getUTCDate() + step), true);
    }
  };
  return (
    <div className="genux-calendar">
      <div className="genux-calendar-controls">
        <GenUXButton
          size="sm"
          fill="outline"
          iconOnly
          icon="arrowRight"
          aria-label={t(yearView ? 'Previous year' : 'Previous month')}
          disabled={year === 1000 && (yearView || month === 0)}
          onClick={() => move(shift(current, -period))}
        />
        <GenUXButton
          size="sm"
          fill="outline"
          text={t(yearView ? 'Month view' : 'Year view')}
          onClick={() => setMode(yearView ? 'month' : 'year')}
        />
        <GenUXButton
          size="sm"
          fill="outline"
          iconOnly
          icon="arrowRight"
          aria-label={t(yearView ? 'Next year' : 'Next month')}
          disabled={year === 9999 && (yearView || month === 11)}
          onClick={() => move(shift(current, period))}
        />
      </div>
      <strong id={heading} aria-live="polite">
        {yearView ? year : header.format(current)}
      </strong>
      <table role="grid" aria-labelledby={heading} ref={table}>
        {!yearView && (
          <thead>
            <tr>
              {Array.from({ length: 7 }, (_, i) => {
                const day = dateOf(2026, 0, 4 + i + start);
                return (
                  <th scope="col" key={i} aria-label={weekdayName.format(day)}>
                    {weekday.format(day)}
                  </th>
                );
              })}
            </tr>
          </thead>
        )}
        <tbody>
          {Array.from({ length: Math.ceil((offset + count) / width) }, (_, row) => (
            <tr key={row}>
              {Array.from({ length: width }, (_, col) => {
                const index = row * width + col - offset;
                if (index < 0 || index >= count) return <td key={col} />;
                const date = yearView
                  ? shift(current, index - month)
                  : dateOf(year, month, index + 1);
                const key = iso(date);
                const selected = yearView ? value.slice(0, 7) === key.slice(0, 7) : value === key;
                const blocked = !yearView && disabledDate?.(key);
                const notes = yearView ? undefined : events?.[key];
                const name = yearView ? header.format(date) : full.format(date);
                return (
                  <td key={col} aria-selected={selected}>
                    <button
                      type="button"
                      data-date={key}
                      aria-disabled={blocked || undefined}
                      tabIndex={key === cursor ? 0 : -1}
                      aria-label={notes?.length ? [name, ...notes].join(', ') : name}
                      onKeyDown={event => keyDown(event, date, col)}
                      onClick={() => {
                        setCursor(key);
                        if (yearView) {
                          restoreFocus.current = true;
                          setMode('month');
                        } else if (!blocked) onSelect(key);
                      }}
                    >
                      {yearView ? short.format(date) : index + 1}
                      {!!notes?.length && <span aria-hidden="true">{notes.length}</span>}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
