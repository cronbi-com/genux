import { useId, useState } from 'react';
import GenUXButton from './GenUXButton';
import { GenUXSelect } from './GenUXControls';
import { GenUXModal } from './GenUXFeedback';
import { normalizeSearch } from '../i18n';
import { useI18n } from './useI18n';

export type GenUXRegionValue = Readonly<{ country: string; locale: string; currency: string }>;
export type GenUXRegionOption = Readonly<{ id: string; label: string }>;
export type GenUXRegionSelectorProps = {
  open: boolean;
  value: GenUXRegionValue;
  options: Readonly<{
    countries: readonly GenUXRegionOption[];
    /** Name each language in that language. */
    locales: readonly GenUXRegionOption[];
    currencies: readonly GenUXRegionOption[];
  }>;
  /** The host's rule for the language and currency of a newly chosen country. */
  suggest?: (country: string) => Partial<GenUXRegionValue>;
  onSave: (value: GenUXRegionValue) => void;
  onOpenChange: (open: boolean) => void;
};

/** Country, language and currency in one window. Nothing leaves it before Save. */
export default function GenUXRegionSelector({
  open,
  value,
  options,
  suggest,
  onSave,
  onOpenChange,
}: GenUXRegionSelectorProps) {
  const { t } = useI18n();
  const id = useId();
  const [draft, setDraft] = useState(value);
  const [shown, setShown] = useState(open);
  // Every opening starts from the saved value, so a cancelled draft never comes back.
  if (shown !== open) {
    setShown(open);
    if (open) setDraft(value);
  }
  const field = (
    key: keyof GenUXRegionValue,
    label: string,
    list: readonly GenUXRegionOption[],
    change: (next: string) => void,
  ) => (
    <div className="genux-region-field">
      <label htmlFor={`${id}-${key}`}>{label}</label>
      <GenUXSelect
        id={`${id}-${key}`}
        value={draft[key]}
        onChange={change}
        showSearch={
          key === 'country' && {
            filterOption: (input, option) =>
              normalizeSearch(String(option?.label ?? '')).includes(normalizeSearch(input)),
          }
        }
        options={list.map(item => ({
          value: item.id,
          label: key === 'locale' ? <span lang={item.id}>{item.label}</span> : item.label,
        }))}
      />
    </div>
  );
  return (
    <GenUXModal
      open={open}
      title={t('Region and language')}
      rootClassName="genux-region-selector"
      onCancel={() => onOpenChange(false)}
      footer={
        <div className="genux-region-actions">
          <GenUXButton fill="outline" text={t('Cancel')} onClick={() => onOpenChange(false)} />
          <GenUXButton
            text={t('Save')}
            onClick={() => {
              onSave(draft);
              onOpenChange(false);
            }}
          />
        </div>
      }
    >
      <div className="genux-region-fields">
        {field('country', t('Country'), options.countries, country =>
          setDraft(previous => ({ ...previous, ...suggest?.(country), country })),
        )}
        {field('locale', t('Language'), options.locales, locale =>
          setDraft(previous => ({ ...previous, locale })),
        )}
        {field('currency', t('Currency'), options.currencies, currency =>
          setDraft(previous => ({ ...previous, currency })),
        )}
      </div>
    </GenUXModal>
  );
}
