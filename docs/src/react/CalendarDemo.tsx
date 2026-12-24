import { useState } from 'react';
import GenUXProvider from './GenUXProvider';
import GenUXCalendar from './GenUXCalendar';

import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

function Selection({ value }: { value: string }) {
  const { locale, t } = useI18n();
  const text = new Intl.DateTimeFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(value + 'T00:00:00Z'));
  return <output data-value={value}>{t('Selected date · {day}', { day: text })}</output>;
}
export default function CalendarDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [day, setDay] = useState('2028-02-28');
  const [year, setYear] = useState('2026-12-18');
  const [date, setDate] = useState('2026-12-18');
  const agenda: Record<string, string[]> = {
    '2026-12-16': [t('09:10 · Order confirmed')],
    '2026-12-18': [t('11:40 · Pickup at Moda'), t('16:00 · Stock check')],
    '2026-12-22': [t('14:00 · Return collection')],
  };
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="calendar-month" title={t('Day selection')}>
        <div className="genux-calendar-example">
          <GenUXCalendar value={day} onSelect={setDay} />
          <Selection value={day} />
        </div>
      </ExamplePreview>
      <ExamplePreview id="calendar-year" title={t('Browse by year')}>
        <div className="genux-calendar-example">
          <GenUXCalendar defaultMode="year" value={year} onSelect={setYear} />
          <Selection value={year} />
        </div>
      </ExamplePreview>
      <ExamplePreview id="calendar-agenda" title={t('Delivery agenda')}>
        <div className="genux-calendar-example">
          <GenUXCalendar events={agenda} value={date} onSelect={setDate} />
          <Selection value={date} />
          <div aria-live="polite">
            {agenda[date]?.map(entry => <div key={entry}>{entry}</div>) ??
              t('No deliveries scheduled')}
          </div>
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
