import type { ComponentDoc } from './catalog';
export const calendarComponent: ComponentDoc = {
  slug: 'calendar',
  title: 'Calendar',
  summary: 'Browse a year, choose a day and read its agenda without leaving the calendar.',
  antdComponent: 'Calendar pattern · native date grid',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/calendar/',
  whenToUse: [
    'Use a calendar to explore dates. Use Date and time for compact form fields.',
    'Keep event details near the selected day.',
  ],
  examples: [
    {
      id: 'month',
      title: 'Day selection',
      description: 'Browse February 2028 and select leap day.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXCalendar from '../src/react/GenUXCalendar';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-calendar.css';
function Selection({ value }: { value: string }) {
  const { locale, t } = useI18n();
  const text = new Intl.DateTimeFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(value + 'T00:00:00Z'));
  return <output data-value={value}>{t('Selected date · {day}', { day: text })}</output>;
}
export default function Example({
  availability = 'all',
  firstDay = 'auto',
}: { availability?: 'all' | 'weekdays'; firstDay?: 'auto' | 1 | 0 } = {}) {
  const { t } = useI18n();
  const [day, setDay] = useState('2028-02-28');

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-calendar-example">
        <GenUXCalendar
          weekStartsOn={firstDay === 'auto' ? undefined : firstDay}
          value={day}
          onSelect={setDay}
          disabledDate={
            availability === 'weekdays'
              ? (key) => [0, 6].includes(new Date(key + 'T00:00:00Z').getUTCDay())
              : undefined
          }
        />
        <Selection value={day} />
        {availability === 'weekdays' && <span>{t('Weekends are unavailable.')}</span>}
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'year',
      title: 'Browse by year',
      description: 'Choose a month before selecting a day.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXCalendar from '../src/react/GenUXCalendar';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-calendar.css';
function Selection({ value }: { value: string }) {
  const { locale, t } = useI18n();
  const text = new Intl.DateTimeFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(value + 'T00:00:00Z'));
  return <output data-value={value}>{t('Selected date · {day}', { day: text })}</output>;
}
export default function Example({ firstDay = 'auto' }: { firstDay?: 'auto' | 1 | 0 } = {}) {
  const [year, setYear] = useState('2026-12-18');

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-calendar-example">
        <GenUXCalendar
          weekStartsOn={firstDay === 'auto' ? undefined : firstDay}
          defaultMode="year"
          value={year}
          onSelect={setYear}
        />
        <Selection value={year} />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'agenda',
      title: 'Delivery agenda',
      description: 'The underlined number shows how many entries a day has.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXCalendar from '../src/react/GenUXCalendar';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-calendar.css';
function Selection({ value }: { value: string }) {
  const { locale, t } = useI18n();
  const text = new Intl.DateTimeFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(value + 'T00:00:00Z'));
  return <output data-value={value}>{t('Selected date · {day}', { day: text })}</output>;
}
export default function Example({ firstDay = 'auto' }: { firstDay?: 'auto' | 1 | 0 } = {}) {
  const { t } = useI18n();
  const [date, setDate] = useState('2026-12-18');
  const agenda: Record<string, string[]> = {
    '2026-12-16': [t('09:10 · Order confirmed')],
    '2026-12-18': [t('11:40 · Pickup at Moda'), t('16:00 · Stock check')],
    '2026-12-22': [t('14:00 · Return collection')],
  };

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-calendar-example">
        <GenUXCalendar
          weekStartsOn={firstDay === 'auto' ? undefined : firstDay}
          events={agenda}
          value={date}
          onSelect={setDate}
        />
        <Selection value={date} />
        <div aria-live="polite">
          {agenda[date]?.map((entry) => <div key={entry}>{entry}</div>) ??
            t('No deliveries scheduled')}
        </div>
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'disabledDate',
      type: '(date: string) => boolean',
      defaultValue: 'undefined',
      description: 'Block selection of a date while keeping keyboard navigation available.',
    },

    {
      property: 'value',
      type: 'string',
      defaultValue: 'Required',
      description: 'Selected day in YYYY-MM-DD format, from year 1000 through 9999.',
    },
    {
      property: 'onSelect',
      type: '(date: string) => void',
      defaultValue: 'Required',
      description: 'Receives a confirmed day, including a new month if needed.',
    },
    {
      property: 'defaultMode',
      type: "'month' | 'year'",
      defaultValue: 'month',
      description: 'Start on a grid of days or months.',
    },
    {
      property: 'weekStartsOn',
      type: '0 | 1',
      defaultValue: 'Locale',
      description: 'Use 0 for Sunday or 1 for Monday.',
    },
    {
      property: 'events',
      type: 'Record<string, readonly string[]>',
      defaultValue: 'undefined',
      description: 'Map date keys to event descriptions.',
    },
  ],
  accessibility: [
    'Use arrows to move, Home and End for row edges, and Enter or Space to choose.',
    'Page Up and Page Down change the period. Hold Shift to move by year.',
  ],
  notes: [
    'The grid uses calendar dates without a time zone conversion. The Turkish week starts on Monday.',
  ],
};
