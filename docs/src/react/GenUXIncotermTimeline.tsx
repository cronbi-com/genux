import GenUXSteps from './GenUXSteps';
import { useI18n } from './useI18n';

export type GenUXIncotermStop = Readonly<{ id: string; label: string }>;
export type GenUXIncotermTimelineProps = {
  /** The delivery term as agreed, such as FOB. Its rules stay with the host. */
  code: string;
  stops: readonly GenUXIncotermStop[];
  /** The last stop up to which the seller pays. */
  costUntil: string;
  /** The last stop up to which the seller carries the risk. */
  riskUntil: string;
};

/** Where cost and risk pass from the seller to the buyer: two lines, and the same in a sentence. */
export default function GenUXIncotermTimeline({
  code,
  stops,
  costUntil,
  riskUntil,
}: GenUXIncotermTimelineProps) {
  const { t } = useI18n();
  const cost = stops.findIndex(stop => stop.id === costUntil);
  const risk = stops.findIndex(stop => stop.id === riskUntil);
  const sentence = (until: number, kind: 'cost' | 'risk') => {
    const stop = stops[until]?.label;
    if (!stop)
      return kind === 'cost' ? t('The buyer pays all costs.') : t('The buyer carries all risk.');
    return kind === 'cost'
      ? t('The seller pays the costs up to {stop}.', { stop })
      : t('The seller carries the risk up to {stop}.', { stop });
  };
  const track = (until: number, name: string) => (
    <div className="genux-incoterm-track">
      <span>{name}</span>
      <span className="genux-incoterm-line" aria-hidden="true">
        {stops.map((stop, index) => (
          <span key={stop.id} data-seller={index <= until || undefined} />
        ))}
      </span>
    </div>
  );
  return (
    <section className="genux-incoterm" aria-label={t('Delivery term {code}', { code })}>
      <p>
        <strong>{code}</strong> {sentence(cost, 'cost')} {sentence(risk, 'risk')}
      </p>
      <GenUXSteps
        label={t('Delivery stops')}
        current={Math.max(cost, risk, 0)}
        items={stops.map((stop, index) => ({
          key: stop.id,
          title: stop.label,
          status: index <= Math.max(cost, risk) ? 'finish' : 'wait',
          content: (
            <>
              {index <= cost ? t('Cost: seller') : t('Cost: buyer')}
              <br />
              {index <= risk ? t('Risk: seller') : t('Risk: buyer')}
            </>
          ),
        }))}
      />
      {track(cost, t('Seller pays'))}
      {track(risk, t('Seller risk'))}
    </section>
  );
}
