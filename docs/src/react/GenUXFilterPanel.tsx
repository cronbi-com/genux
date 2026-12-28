import { useId, useState } from 'react';
import GenUXAccordion from './GenUXAccordion';
import GenUXButton from './GenUXButton';
import { GenUXCheckbox, GenUXRadio } from './GenUXControls';
import GenUXInput from './GenUXInput';
import GenUXInputNumber from './GenUXInputNumber';
import { Drawer } from './GenUXOverlay';
import GenUXPill from './GenUXPill';
import GenUXSlider from './GenUXSlider';
import GenUXTree from './GenUXTree';
import type { GenUXTreeNode } from './GenUXTreeData';
import { normalizeSearch } from '../i18n';
import { useI18n } from './useI18n';

export type GenUXFilterOption = Readonly<{
  id: string;
  label: string;
  /** Results behind the option, counted by the host. */
  count?: number;
  disabled?: boolean;
  /** Lower levels of a tree section. */
  children?: readonly GenUXFilterOption[];
}>;
export type GenUXFilterSection = Readonly<{
  id: string;
  label: string;
  kind: 'checks' | 'radio' | 'range' | 'tree';
  options?: readonly GenUXFilterOption[];
  searchable?: boolean;
  /** Limits and unit of a range section. */
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}>;
export type GenUXFilterRange = Readonly<{ min?: number; max?: number }>;
/** Chosen ids, or a range, by section id. A section without a choice is absent. */
export type GenUXFilterValue = Readonly<Record<string, readonly string[] | GenUXFilterRange>>;
export type GenUXFilterPanelProps = {
  sections: readonly GenUXFilterSection[];
  value: GenUXFilterValue;
  /** The host runs the search. */
  onChange: (value: GenUXFilterValue) => void;
  onClear: () => void;
  /** Counts are being refreshed; choices stay usable. */
  loading?: boolean;
  /** With `onOpenChange` the same content opens in a drawer, for phones. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const visibleOptions = 6;
const idsOf = (value: GenUXFilterValue[string] | undefined): readonly string[] =>
  Array.isArray(value) ? (value as readonly string[]) : [];
const rangeOf = (value: GenUXFilterValue[string] | undefined): GenUXFilterRange =>
  value && !Array.isArray(value) ? (value as GenUXFilterRange) : {};
const flatten = (options: readonly GenUXFilterOption[] = []): GenUXFilterOption[] =>
  options.flatMap(option => [option, ...flatten(option.children)]);

type FieldProps = {
  section: GenUXFilterSection;
  value: GenUXFilterValue[string] | undefined;
  onChange: (next: GenUXFilterValue[string] | undefined) => void;
};

function OptionLabel({ option }: { option: GenUXFilterOption }) {
  return (
    <span className="genux-filter-option">
      {option.label}
      {option.count !== undefined && <span className="genux-filter-count">({option.count})</span>}
    </span>
  );
}

function Options({ section, value, onChange }: FieldProps) {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [all, setAll] = useState(false);
  const chosen = idsOf(value);
  const options = section.options ?? [];
  const matching = options.filter(option =>
    normalizeSearch(option.label).includes(normalizeSearch(query)),
  );
  // A chosen option never disappears behind "Show more".
  const shown =
    all || query
      ? matching
      : matching.filter((option, index) => index < visibleOptions || chosen.includes(option.id));
  const set = (ids: readonly string[]) => onChange(ids.length ? ids : undefined);
  return (
    <div className="genux-filter-options">
      {section.searchable && (
        <GenUXInput
          size="sm"
          value={query}
          aria-label={t('Search in {name}', { name: section.label })}
          placeholder={t('Search in {name}', { name: section.label })}
          onChange={event => setQuery(event.target.value)}
        />
      )}
      {section.kind === 'radio' ? (
        <GenUXRadio.Group
          aria-label={section.label}
          className="genux-filter-options"
          value={chosen[0] ?? null}
          onChange={event => set([event.target.value as string])}
        >
          {shown.map(option => (
            <GenUXRadio key={option.id} value={option.id} disabled={option.disabled}>
              <OptionLabel option={option} />
            </GenUXRadio>
          ))}
        </GenUXRadio.Group>
      ) : (
        shown.map(option => (
          <GenUXCheckbox
            key={option.id}
            checked={chosen.includes(option.id)}
            disabled={option.disabled}
            onChange={event =>
              set(
                event.target.checked
                  ? [...chosen, option.id]
                  : chosen.filter(id => id !== option.id),
              )
            }
          >
            <OptionLabel option={option} />
          </GenUXCheckbox>
        ))
      )}
      {query && !matching.length && <p role="status">{t('No option matches.')}</p>}
      {!query && matching.length > visibleOptions && (
        <GenUXButton
          size="sm"
          fill="text"
          text={all ? t('Show less') : t('Show more')}
          aria-expanded={all}
          onClick={() => setAll(!all)}
        />
      )}
    </div>
  );
}

function Range({ section, value, onChange }: FieldProps) {
  const { t } = useI18n();
  const id = useId();
  const { min = 0, max = 100, step = 1, unit } = section;
  const saved = rangeOf(value);
  const [seen, setSeen] = useState(value);
  const [draft, setDraft] = useState<GenUXFilterRange>(saved);
  if (seen !== value) {
    setSeen(value);
    setDraft(saved);
  }
  const wrong = draft.min !== undefined && draft.max !== undefined && draft.min > draft.max;
  const commit = (next: GenUXFilterRange) => {
    setDraft(next);
    if (next.min !== undefined && next.max !== undefined && next.min > next.max) return;
    onChange(next.min === undefined && next.max === undefined ? undefined : next);
  };
  const low = Math.min(draft.min ?? min, draft.max ?? max);
  const high = Math.max(draft.min ?? min, draft.max ?? max);
  const field = (key: 'min' | 'max', label: string) => (
    <div>
      <label htmlFor={`${id}-${key}`}>{unit ? `${label} (${unit})` : label}</label>
      <GenUXInputNumber<number>
        id={`${id}-${key}`}
        size="sm"
        min={min}
        max={max}
        step={step}
        value={draft[key] ?? null}
        status={wrong ? 'error' : undefined}
        aria-describedby={`${id}-problem`}
        onChange={next => commit({ ...draft, [key]: next ?? undefined })}
      />
    </div>
  );
  return (
    <div className="genux-filter-options">
      <GenUXSlider
        range
        min={min}
        max={max}
        step={step}
        value={[low, high]}
        ariaLabelForHandle={[
          t('Lowest {name}', { name: section.label }),
          t('Highest {name}', { name: section.label }),
        ]}
        onChange={([from, to]) => setDraft({ min: from, max: to })}
        onChangeComplete={([from, to]) =>
          commit({ min: from === min ? undefined : from, max: to === max ? undefined : to })
        }
      />
      <div className="genux-filter-range">
        {field('min', t('Lowest'))}
        {field('max', t('Highest'))}
      </div>
      <p id={`${id}-problem`} className="genux-filter-problem" role="status">
        {wrong ? t('The lowest value is above the highest one.') : ''}
      </p>
    </div>
  );
}

function toNodes(options: readonly GenUXFilterOption[] = []): GenUXTreeNode[] {
  return options.map(option => ({
    key: option.id,
    label: option.count === undefined ? option.label : `${option.label} (${option.count})`,
    disabled: option.disabled,
    children: option.children && toNodes(option.children),
  }));
}

function Panel({
  sections,
  value,
  onChange,
  onClear,
  loading,
}: Omit<GenUXFilterPanelProps, 'open' | 'onOpenChange'>) {
  const { t, locale } = useI18n();
  const format = new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US');
  const set = (id: string, next: GenUXFilterValue[string] | undefined) => {
    const { [id]: _, ...rest } = value;
    onChange(next === undefined ? rest : { ...rest, [id]: next });
  };
  const chips = sections.flatMap(section => {
    if (section.kind === 'range') {
      const { min, max } = rangeOf(value[section.id]);
      if (min === undefined && max === undefined) return [];
      const from = format.format(min ?? section.min ?? 0);
      const text =
        max === undefined
          ? t('{name}: {min} and above', { name: section.label, min: from })
          : t('{name}: {min}–{max}', { name: section.label, min: from, max: format.format(max) });
      return [{ key: section.id, text, remove: () => set(section.id, undefined) }];
    }
    const chosen = idsOf(value[section.id]);
    const options = flatten(section.options);
    return chosen.map(id => ({
      key: `${section.id}:${id}`,
      text: options.find(option => option.id === id)?.label ?? id,
      remove: () => {
        const rest = chosen.filter(item => item !== id);
        set(section.id, rest.length ? rest : undefined);
      },
    }));
  });
  return (
    <div className="genux-filter-panel" role="group" aria-label={t('Filters')} aria-busy={loading}>
      <p className="genux-filter-status" role="status">
        {loading ? t('Updating the counts') : ''}
      </p>
      {chips.length > 0 && (
        <div className="genux-filter-chosen" role="group" aria-label={t('Active filters')}>
          {chips.map(chip => (
            <GenUXPill
              key={chip.key}
              closable
              closeLabel={t('Remove filter {name}', { name: chip.text })}
              onClose={event => {
                // The host removes the pill by changing the value.
                event.preventDefault();
                chip.remove();
              }}
            >
              {chip.text}
            </GenUXPill>
          ))}
          <GenUXButton
            size="sm"
            fill="text"
            text={t('Clear all filters')}
            onClick={() => onClear()}
          />
        </div>
      )}
      <GenUXAccordion
        defaultActiveKey={sections.map(section => section.id)}
        items={sections.map(section => {
          const field = {
            section,
            value: value[section.id],
            onChange: (next: GenUXFilterValue[string] | undefined) => set(section.id, next),
          };
          return {
            key: section.id,
            label: section.label,
            children:
              section.kind === 'range' ? (
                <Range {...field} />
              ) : section.kind === 'tree' ? (
                <GenUXTree
                  label={section.label}
                  nodes={toNodes(section.options)}
                  checkedKeys={idsOf(field.value)}
                  onCheck={keys => field.onChange(keys.length ? keys : undefined)}
                />
              ) : (
                <Options {...field} />
              ),
          };
        })}
      />
    </div>
  );
}

/** Sections that narrow a product list. Counts and results come from the host. */
export default function GenUXFilterPanel({
  open = false,
  onOpenChange,
  ...panel
}: GenUXFilterPanelProps) {
  const { t } = useI18n();
  if (!onOpenChange) return <Panel {...panel} />;
  return (
    <Drawer
      open={open}
      onClose={() => onOpenChange(false)}
      title={t('Filters')}
      placement="left"
      rootClassName="genux-filter-drawer"
      footer={
        <GenUXButton width="full" text={t('Show results')} onClick={() => onOpenChange(false)} />
      }
    >
      <Panel {...panel} />
    </Drawer>
  );
}
