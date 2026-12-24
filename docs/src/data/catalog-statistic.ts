import type { ComponentDoc } from './catalog';
export const statisticComponent: ComponentDoc = {
  slug: 'statistic',
  title: 'Statistic',
  summary: 'Show a key number with its unit, distinguish missing data from zero and track time.',
  antdComponent: 'Statistic',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/statistic/',
  whenToUse: [
    'Name the metric and specify its time period. Keep related numbers together.',
    'Use a countdown for a deadline and a stopwatch for time since an event.',
  ],
  examples: [
    {
      id: 'overview',
      title: 'Sales figures',
      description: 'Change language to see currency and number formatting update.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXStatistic from '../src/react/GenUXStatistic';
import '../src/styles/genux-statistic.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXStatistic title="Net sales" currency="TRY" value={48260.5} precision={2} />
  </GenUXProvider>;
}`,
    },
    {
      id: 'states',
      title: 'Loading, zero and missing data',
      description: 'Compare a confirmed zero with an unknown customer rating.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXStatistic from '../src/react/GenUXStatistic';
import '../src/styles/genux-statistic.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXStatistic title="Cancelled orders" value={0} />
    <GenUXStatistic title="Customer rating" value={null} suffix="/ 5" />
  </GenUXProvider>;
}`,
    },
    {
      id: 'timers',
      title: 'Countdown and elapsed time',
      description: 'Start the ten-second example or measure time with the stopwatch.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXStatistic from '../src/react/GenUXStatistic';
import '../src/styles/genux-statistic.css';

export default function Example({ deadline }: { deadline: number }) {
  return <GenUXProvider appearance="docs">
    <GenUXStatistic.Timer title="Time remaining" value={deadline} />
  </GenUXProvider>;
}`,
    },
  ],
  api: [
    {
      property: 'title',
      type: 'string',
      defaultValue: 'Required',
      description: 'Visible name of the number or timer.',
    },
    {
      property: 'value',
      type: 'number | null',
      defaultValue: 'undefined',
      description: 'Missing and non-finite values show a localized message.',
    },
    {
      property: 'precision',
      type: 'number',
      defaultValue: 'undefined',
      description: 'Fixed decimal places from zero through twenty.',
    },
    {
      property: 'currency',
      type: 'string',
      defaultValue: 'undefined',
      description: 'A three-letter currency code such as TRY.',
    },
    {
      property: 'prefix / suffix',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Symbols or units around an available value.',
    },
    {
      property: 'formatter',
      type: '(value: number) => ReactNode',
      defaultValue: 'undefined',
      description: 'Overrides locale formatting for a valid number.',
    },
    {
      property: 'loading',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Shows a loading placeholder while the value is pending.',
    },
    {
      property: 'Timer.value',
      type: 'number',
      defaultValue: 'Required',
      description: 'Deadline or start time in milliseconds since the Unix epoch.',
    },
    {
      property: 'Timer.type',
      type: "'countdown' | 'countup'",
      defaultValue: 'countdown',
      description: 'Counts down to zero or up from a start time.',
    },
    {
      property: 'Timer.onFinish',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Called once when a countdown reaches zero.',
    },
  ],
  accessibility: [
    'Timers start on request in these examples. Completion is announced once, without announcing every second.',
    'Use a descriptive title even when the number is still loading.',
  ],
  notes: [
    'The clock uses an absolute time in milliseconds and recalculates the elapsed time after an inactive tab resumes.',
  ],
};
