import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState } from 'react';
import GenUXProvider from './GenUXProvider';
import GenUXButton from './GenUXButton';
import GenUXStatistic from './GenUXStatistic';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function StatisticDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t, locale } = useI18n();
  const [precision, setPrecision] = useState<2 | 0 | 1 | 3>(2);
  const [currency, setCurrency] = useState<'TRY' | 'EUR' | 'USD'>('TRY');
  const [rateDigits, setRateDigits] = useState<1 | 0 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [deadline, setDeadline] = useState<number>();
  const [finished, setFinished] = useState(false);
  const [start, setStart] = useState<number>();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Statistic">
        <ExampleChoice
          label="Net sales · decimal places"
          value={precision}
          onChange={setPrecision}
          options={[
            [2, '2'],
            [0, '0'],
            [1, '1'],
            [3, '3'],
          ]}
        />
        <ExampleChoice
          label="Sample currency"
          value={currency}
          onChange={setCurrency}
          options={[
            ['TRY', 'TRY'],
            ['EUR', 'EUR'],
            ['USD', 'USD'],
          ]}
        />
        <ExampleChoice
          label="Return rate · decimal places"
          value={rateDigits}
          onChange={setRateDigits}
          options={[
            [1, '1'],
            [0, '0'],
            [2, '2'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="statistic-overview" title={t('Sales figures')}>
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
              formatter={value =>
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
      </ExamplePreview>
      <ExamplePreview id="statistic-states" title={t('Loading, zero and missing data')}>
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
      </ExamplePreview>
      <ExamplePreview id="statistic-timers" title={t('Countdown and elapsed time')}>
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
                <GenUXStatistic title={t('Elapsed time')} value={0} formatter={() => '00:00:00'} />
              ) : (
                <GenUXStatistic.Timer type="countup" title={t('Elapsed time')} value={start} />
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
      </ExamplePreview>
    </GenUXProvider>
  );
}
