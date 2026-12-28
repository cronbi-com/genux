import { useEffect, useId, useRef, useState } from 'react';
import GenUXButton from './GenUXButton';
import { GenUXSelect } from './GenUXControls';
import { GenUXAlert } from './GenUXFeedback';
import GenUXSteps from './GenUXSteps';
import {
  buildCombinations,
  countCombinations,
  countRemoved,
  type VariantAxis,
} from '../data/variant-combinations';
import { normalizeSearch } from '../i18n';
import { useI18n } from './useI18n';

export type GenUXVariantAxis = VariantAxis;
export type GenUXVariantAttribute = Readonly<{
  id: string;
  label: string;
  options: readonly Readonly<{ id: string; label: string }>[];
}>;
export type GenUXVariantWizardProps = {
  attributes: readonly GenUXVariantAttribute[];
  /** The variants the product has now. */
  initialAxes?: readonly GenUXVariantAxis[];
  maxCombinations?: number;
  onApply: (axes: GenUXVariantAxis[]) => void;
  onCancel: () => void;
};

const listed = 60;
const filterOption = (input: string, option?: { label?: unknown }) =>
  normalizeSearch(String(option?.label ?? '')).includes(normalizeSearch(input));

/** Attributes, values, combinations, then apply. Going back keeps every choice. */
export default function GenUXVariantWizard({
  attributes,
  initialAxes = [],
  maxCombinations = 100,
  onApply,
  onCancel,
}: GenUXVariantWizardProps) {
  const { t, locale } = useI18n();
  const id = useId();
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<readonly string[]>(() =>
    initialAxes.map(axis => axis.attributeId),
  );
  // Values stay here even while their attribute is off, so nothing is lost on the way back.
  const [values, setValues] = useState<Readonly<Record<string, readonly string[]>>>(() =>
    Object.fromEntries(initialAxes.map(axis => [axis.attributeId, axis.optionIds])),
  );
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) heading.current?.focus();
    moved.current = false;
  }, [step]);
  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };
  const format = new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US');
  const picked = chosen.flatMap(key => attributes.find(attribute => attribute.id === key) ?? []);
  const axes: GenUXVariantAxis[] = picked.map(attribute => ({
    attributeId: attribute.id,
    optionIds: values[attribute.id] ?? [],
  }));
  const total = countCombinations(axes);
  const removed = countRemoved(initialAxes, axes);
  const problem =
    chosen.length === 0
      ? t('Choose at least one attribute.')
      : step === 0
        ? ''
        : total === 0
          ? t('Choose at least one value for every attribute.')
          : total > maxCombinations
            ? t('{count} combinations are above the limit of {max}. Remove some values.', {
                count: format.format(total),
                max: format.format(maxCombinations),
              })
            : '';
  const steps = [t('Attributes'), t('Values'), t('Combinations'), t('Apply')];
  const nameOf = (combination: Readonly<Record<string, string>>) =>
    picked
      .map(
        attribute =>
          attribute.options.find(option => option.id === combination[attribute.id])?.label,
      )
      .join(' / ');
  return (
    <section className="genux-variant-wizard" aria-label={t('Create variants')}>
      <GenUXSteps
        label={t('Create variants')}
        current={step}
        items={steps.map(title => ({ key: title, title }))}
      />
      <h3 ref={heading} tabIndex={-1}>
        {steps[step]}
      </h3>
      {step === 0 && (
        <div className="genux-variant-field">
          <label htmlFor={`${id}-attributes`}>{t('What differs between the variants?')}</label>
          <GenUXSelect
            id={`${id}-attributes`}
            mode="multiple"
            value={[...chosen]}
            onChange={(next: string[]) => setChosen(next)}
            showSearch={{ filterOption }}
            options={attributes.map(item => ({ value: item.id, label: item.label }))}
          />
        </div>
      )}
      {step === 1 &&
        picked.map(attribute => (
          <div key={attribute.id} className="genux-variant-field">
            <label htmlFor={`${id}-${attribute.id}`}>{attribute.label}</label>
            <GenUXSelect
              id={`${id}-${attribute.id}`}
              mode="multiple"
              value={[...(values[attribute.id] ?? [])]}
              onChange={(next: string[]) =>
                setValues(previous => ({ ...previous, [attribute.id]: next }))
              }
              showSearch={{ filterOption }}
              options={attribute.options.map(item => ({ value: item.id, label: item.label }))}
            />
          </div>
        ))}
      {step === 2 && (
        <ul className="genux-variant-list" role="list">
          {buildCombinations(axes, listed).map(combination => (
            <li key={Object.values(combination).join('/')}>{nameOf(combination)}</li>
          ))}
          {total > listed && (
            <li>{t('and {count} more', { count: format.format(total - listed) })}</li>
          )}
        </ul>
      )}
      {step === 3 &&
        (removed > 0 ? (
          <GenUXAlert
            status="warning"
            title={t('Existing variants that will be deleted: {count}', {
              count: format.format(removed),
            })}
          />
        ) : (
          <p>{t('No existing variant will be deleted.')}</p>
        ))}
      <p id={`${id}-status`} role="status" data-problem={!!problem || undefined}>
        {problem || (step > 0 && t('Combinations: {count}', { count: format.format(total) }))}
      </p>
      <div className="genux-variant-actions">
        <GenUXButton fill="text" text={t('Cancel')} onClick={() => onCancel()} />
        {step > 0 && <GenUXButton fill="outline" text={t('Back')} onClick={() => go(step - 1)} />}
        {step < 3 ? (
          <GenUXButton
            text={t('Next')}
            disabled={!!problem}
            aria-describedby={`${id}-status`}
            onClick={() => go(step + 1)}
          />
        ) : (
          <GenUXButton
            text={t('Apply variants')}
            disabled={!!problem}
            aria-describedby={`${id}-status`}
            onClick={() => onApply(axes)}
          />
        )}
      </div>
    </section>
  );
}
