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
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-statistic.css';

export default function Example({
  precision = 2,
  currency = 'TRY',
  rateDigits = 1,
}: {
  precision?: 2 | 0 | 1 | 3;
  currency?: 'TRY' | 'EUR' | 'USD';
  rateDigits?: 1 | 0 | 2;
} = {}) {
  const { t, locale } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-statistic-example">
        <div className="genux-statistic-grid">
          <GenUXStatistic
            title={t('Net sales')}
            currency={currency}
            value={48260.5}
            precision={precision}
          />
          <GenUXStatistic title={t('Orders received')} value={1248} />
          <GenUXStatistic
            title={t('Return rate')}
            value={0.024}
            formatter={(value) =>
              new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
                style: 'percent',
                minimumFractionDigits: rateDigits,
                maximumFractionDigits: rateDigits,
              }).format(value)
            }
          />
        </div>
        <span className="genux-statistic-hint">
          {t('Sample totals for the last seven days.')}
        </span>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'states',
      title: 'Loading, zero and missing data',
      description: 'Compare a confirmed zero with an unknown customer rating.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXButton from '../src/react/GenUXButton';
import GenUXStatistic from '../src/react/GenUXStatistic';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-statistic.css';

export default function Example() {
  const { t } = useI18n();
  const [loading, setLoading] = useState(false);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-statistic-example">
        <div className="genux-statistic-grid">
          <GenUXStatistic title={t('New orders')} value={86} loading={loading} />
          <GenUXStatistic title={t('Cancelled orders')} value={0} loading={loading} />
          <GenUXStatistic
            title={t('Customer rating')}
            value={null}
            suffix="/ 5"
            loading={loading}
          />
        </div>
        <GenUXButton
          size="sm"
          fill="outline"
          text={loading ? t('Show values') : t('Show loading state')}
          onClick={() => setLoading(!loading)}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'timers',
      title: 'Countdown and elapsed time',
      description: 'Start the ten-second example or measure time with the stopwatch.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXButton from '../src/react/GenUXButton';
import GenUXStatistic from '../src/react/GenUXStatistic';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-statistic.css';

export default function Example() {
  const { t } = useI18n();
  const [deadline, setDeadline] = useState<number>();
  const [finished, setFinished] = useState(false);
  const [start, setStart] = useState<number>();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-statistic-example">
        <div className="genux-statistic-grid">
          <div className="genux-statistic-timer">
            {deadline === undefined ? (
              <GenUXStatistic
                title={t('Time remaining')}
                value={10}
                formatter={() => '00:00:10'}
              />
            ) : (
              <GenUXStatistic.Timer
                title={t('Time remaining')}
                value={deadline}
                onFinish={() => setFinished(true)}
              />
            )}
            <GenUXButton
              size="sm"
              text={deadline === undefined ? t('Start countdown') : t('Restart countdown')}
              onClick={() => {
                setDeadline(Date.now() + 10000);
                setFinished(false);
              }}
            />
            <span role="status">{finished ? t('Time is up.') : ''}</span>
          </div>
          <div className="genux-statistic-timer">
            {start === undefined ? (
              <GenUXStatistic
                title={t('Elapsed time')}
                value={0}
                formatter={() => '00:00:00'}
              />
            ) : (
              <GenUXStatistic.Timer
                type="countup"
                title={t('Elapsed time')}
                value={start}
              />
            )}
            <GenUXButton
              size="sm"
              fill="outline"
              text={start === undefined ? t('Start stopwatch') : t('Reset stopwatch')}
              onClick={() => setStart(start === undefined ? Date.now() : undefined)}
            />
          </div>
        </div>
      </div>
    </GenUXProvider>
  );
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
