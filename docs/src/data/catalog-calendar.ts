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
import '../src/styles/genux-calendar.css';

export default function Example() {
  const [date, setDate] = useState('2028-02-28');
  return <GenUXProvider appearance="docs">
    <GenUXCalendar value={date} onSelect={setDate} />
  </GenUXProvider>;
}`,
    },
    {
      id: 'year',
      title: 'Browse by year',
      description: 'Choose a month before selecting a day.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXCalendar from '../src/react/GenUXCalendar';
import '../src/styles/genux-calendar.css';

export default function Example() {
  const [date, setDate] = useState('2026-12-18');
  return <GenUXProvider appearance="docs">
    <GenUXCalendar value={date} onSelect={setDate} defaultMode="year" />
  </GenUXProvider>;
}`,
    },
    {
      id: 'agenda',
      title: 'Delivery agenda',
      description: 'The underlined number shows how many entries a day has.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXCalendar from '../src/react/GenUXCalendar';
import '../src/styles/genux-calendar.css';

export default function Example() {
  const [date, setDate] = useState('2026-12-18');
  return <GenUXProvider appearance="docs">
    <GenUXCalendar value={date} onSelect={setDate} events={{'2026-12-18':['11:40 · Pickup','16:00 · Stock check']}} />
  </GenUXProvider>;
}`,
    },
  ],
  api: [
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
