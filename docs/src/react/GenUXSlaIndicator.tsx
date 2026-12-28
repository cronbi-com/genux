import { useEffect, useState } from 'react';
import GenUXIcon from './GenUXIcon';
import GenUXProgress from './GenUXProgress';
import GenUXStatistic from './GenUXStatistic';
import { formatWhen } from '../data/commerce-format';
import { readSla } from '../data/sla-clock';
import { useI18n } from './useI18n';

export type GenUXSlaIndicatorProps = {
  responseBy?: string | Date;
  resolutionBy?: string | Date;
  /** Once set, the resolution deadline counts instead of the response deadline. */
  respondedOn?: string | Date;
  /** When the clock started; adds the bar of time used. */
  startedOn?: string | Date;
  label?: string;
  /** Fixes the reference time for examples and tests. Left out, the clock updates each minute. */
  now?: Date;
};

const icons = { 'on-time': 'check', 'due-soon': 'bell', overdue: 'x' } as const;

/** Time left until a promised response or resolution, always in words. */
export default function GenUXSlaIndicator({
  responseBy,
  resolutionBy,
  respondedOn,
  startedOn,
  label,
  now,
}: GenUXSlaIndicatorProps) {
  const { t, locale } = useI18n();
  // The server has no reader's clock, so a live indicator starts after mounting.
  const [clock, setClock] = useState<Date>();
  const live = now === undefined;
  useEffect(() => {
    const update = () => setClock(new Date());
    update();
    if (!live) return;
    const handle = setInterval(update, 60_000);
    return () => clearInterval(handle);
  }, [live]);
  const time = now ?? clock;
  const sla = readSla({ responseBy, resolutionBy, respondedOn }, time ?? new Date(0));
  if (!sla) return null;
  const { minutes } = sla;
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const duration = days
    ? t('{days} d {hours} h', { days, hours: hours % 24 })
    : hours
      ? t('{hours} h {minutes} min', { hours, minutes: minutes % 60 })
      : t('{minutes} min', { minutes });
  const reading = !time
    ? '…'
    : sla.state === 'overdue'
      ? t('Overdue by {duration}', { duration })
      : sla.state === 'due-soon'
        ? t('Due soon, {duration} left', { duration })
        : t('{duration} left', { duration });
  const start = startedOn ? new Date(startedOn).getTime() : NaN;
  const span = sla.deadline.getTime() - start;
  const used =
    time && span > 0
      ? Math.min(100, Math.max(0, Math.round(((time.getTime() - start) / span) * 100)))
      : undefined;
  return (
    <div className="genux-sla-indicator" data-state={time ? sla.state : undefined}>
      <GenUXStatistic
        title={label ?? (sla.target === 'response' ? t('Response time') : t('Resolution time'))}
        value={minutes}
        formatter={() => (
          <span className="genux-sla-reading">
            {time && <GenUXIcon name={icons[sla.state]} />}
            {reading}
          </span>
        )}
      />
      {used !== undefined && (
        <GenUXProgress
          label={t('Time used')}
          percent={used}
          status="normal"
          strokeColor="var(--sla-ink)"
        />
      )}
      <p>
        {t('Due {date}', {
          date: formatWhen(sla.deadline, locale, {
            dateStyle: 'medium',
            timeStyle: 'short',
            // Server and first client render agree on UTC; the reader's own zone follows.
            ...(clock ? {} : { timeZone: 'UTC' }),
          })!,
        })}
      </p>
    </div>
  );
}
