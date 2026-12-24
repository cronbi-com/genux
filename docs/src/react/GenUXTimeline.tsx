import { Timeline } from 'antd';
import { useEffect, useRef, useState, type Key, type ReactNode } from 'react';
import { useI18n } from './useI18n';

export type GenUXTimelineItem = {
  key: Key;
  title: ReactNode;
  detail?: ReactNode;
  time?: { dateTime: string; label: string };
  pending?: boolean;
};
export type GenUXTimelineProps = {
  label: string;
  items: readonly GenUXTimelineItem[];
  reverse?: boolean;
  mode?: 'start' | 'end' | 'alternate';
  emptyText?: ReactNode;
};
export default function GenUXTimeline({
  label,
  items,
  reverse = false,
  mode = 'start',
  emptyText,
}: GenUXTimelineProps) {
  const { t } = useI18n();
  const root = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    if (!root.current || mode !== 'alternate' || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWide(entry.contentRect.width >= 640);
    });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [mode]);
  return (
    <div className="genux-timeline" role="group" aria-label={label} ref={root}>
      {items.length ? (
        <Timeline
          reverse={reverse}
          mode={mode === 'alternate' && !wide ? 'start' : mode}
          items={items.map(({ key, title, time, detail, pending }) => ({
            key,
            loading: pending,
            content: (
              <div className="genux-timeline-entry">
                {time && <time dateTime={time.dateTime}>{time.label}</time>}
                <strong>{title}</strong>
                {detail != null && <div>{detail}</div>}
                {pending && <span>{t('In progress')}</span>}
              </div>
            ),
          }))}
        />
      ) : (
        (emptyText ?? t('No events yet'))
      )}
    </div>
  );
}
