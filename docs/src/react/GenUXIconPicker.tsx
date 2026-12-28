import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import GenUXButton from './GenUXButton';
import { GenUXSelect } from './GenUXControls';
import GenUXIcon, { genuxIconNames, type GenUXIconName } from './GenUXIcon';
import GenUXInput from './GenUXInput';
import GenUXPopover from './GenUXPopover';
import { normalizeSearch } from '../i18n';
import { useI18n } from './useI18n';

export type GenUXIconPickerProps = {
  /** Names the field. */
  label: string;
  value?: string;
  onChange: (value: string) => void;
  /** Groups of registered names; unknown names are left out. */
  categories?: readonly Readonly<{ id: string; label: string; icons: readonly string[] }>[];
  /** Adds a field for a name outside the list. */
  allowCustom?: boolean;
};

const known = (name: string): name is GenUXIconName =>
  (genuxIconNames as readonly string[]).includes(name);

function Panel({
  label,
  value,
  categories,
  allowCustom,
  onPick,
}: Omit<GenUXIconPickerProps, 'onChange'> & { onPick: (name: string) => void }) {
  const { t } = useI18n();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [custom, setCustom] = useState('');
  const [active, setActive] = useState(value ?? '');
  useEffect(() => root.current?.querySelector('input')?.focus({ preventScroll: true }), []);
  const pool = category
    ? (categories?.find(item => item.id === category)?.icons ?? [])
    : genuxIconNames;
  const names = pool.filter(
    name => known(name) && normalizeSearch(name).includes(normalizeSearch(query)),
  );
  const stop = names.includes(active) ? active : names[0];
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = [...(grid.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])];
    const index = items.indexOf(event.target as HTMLElement);
    if (index < 0) return;
    const row = items.findIndex(item => item.offsetTop > items[0]!.offsetTop);
    const width = row < 0 ? items.length : row;
    const next = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      ArrowDown: index + width,
      ArrowUp: index - width,
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = items[next];
    if (!target) return;
    setActive(names[next]!);
    target.focus();
  };
  const name = custom.trim();
  return (
    <div ref={root} className="genux-icon-picker-panel">
      <GenUXInput.Search
        aria-label={t('Search icons')}
        placeholder={t('Search icons')}
        value={query}
        onChange={event => setQuery(event.target.value)}
      />
      {!!categories?.length && (
        <GenUXSelect
          aria-label={t('Icon category')}
          value={category}
          onChange={setCategory}
          options={[
            { value: '', label: t('All icons') },
            ...categories.map(item => ({ value: item.id, label: item.label })),
          ]}
        />
      )}
      {names.length ? (
        <div
          ref={grid}
          className="genux-icon-picker-grid"
          role="listbox"
          aria-label={label}
          onKeyDown={move}
        >
          {names.map(item => (
            <button
              key={item}
              type="button"
              role="option"
              aria-selected={item === value}
              aria-label={item}
              title={item}
              tabIndex={item === stop ? 0 : -1}
              onClick={() => onPick(item)}
            >
              <GenUXIcon name={item} />
            </button>
          ))}
        </div>
      ) : (
        <p role="status">{t('No icon matches this search.')}</p>
      )}
      {allowCustom && (
        <div className="genux-icon-picker-custom">
          <label htmlFor={`${id}-custom`}>{t('Another icon name')}</label>
          <GenUXInput
            id={`${id}-custom`}
            value={custom}
            status={name && !known(name) ? 'warning' : undefined}
            aria-describedby={`${id}-advice`}
            onChange={event => setCustom(event.target.value)}
            onPressEnter={() => name && onPick(name)}
          />
          <p id={`${id}-advice`} role="status">
            {name && !known(name)
              ? t('This name is not in the icon set, so nothing will show.')
              : ''}
          </p>
          <GenUXButton
            size="sm"
            fill="outline"
            text={t('Use this name')}
            disabled={!name}
            onClick={() => onPick(name)}
          />
        </div>
      )}
    </div>
  );
}

/** A field that opens the registered icon set. Focus returns to the field after a choice. */
export default function GenUXIconPicker({
  label,
  value,
  onChange,
  ...panel
}: GenUXIconPickerProps) {
  const { t } = useI18n();
  const id = useId();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  return (
    <div
      className="genux-icon-picker"
      onKeyDown={event => {
        if (event.key !== 'Escape' || !open || event.defaultPrevented) return;
        event.stopPropagation();
        close();
      }}
    >
      <span id={id}>{label}</span>
      <GenUXPopover
        open={open}
        onOpenChange={setOpen}
        destroyOnHidden
        placement="bottomLeft"
        content={
          <Panel
            {...panel}
            label={label}
            value={value}
            onPick={name => {
              onChange(name);
              close();
            }}
          />
        }
      >
        <button
          ref={trigger}
          type="button"
          className="genux-icon-picker-trigger"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-labelledby={`${id} ${id}-value`}
        >
          {value && known(value) && <GenUXIcon name={value} />}
          <span id={`${id}-value`}>{value || t('Choose an icon')}</span>
          <GenUXIcon name="caret-down" />
        </button>
      </GenUXPopover>
      {value && !known(value) && (
        <p>{t('This name is not in the icon set, so nothing will show.')}</p>
      )}
    </div>
  );
}
