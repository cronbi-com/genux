import { useEffect, useId, useState } from 'react';
import GenUXIcon, { type GenUXIconName } from './GenUXIcon';
import GenUXInput from './GenUXInput';
import { GenUXModal } from './GenUXFeedback';
import GenUXSpin from './GenUXSpin';
import { useI18n } from './useI18n';

export type GenUXCommandResult = Readonly<{
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon?: GenUXIconName;
}>;
export type GenUXCommandSearchProps = {
  open: boolean;
  query: string;
  /** Already filtered and permitted by the host; shown as given. */
  results: readonly GenUXCommandResult[];
  loading?: boolean;
  onQueryChange: (query: string) => void;
  onSelect: (id: string) => void;
  /** The host also owns the shortcut that opens the window. */
  onOpenChange: (open: boolean) => void;
};

/** One field to reach any screen or record. Focus stays in the field; the arrows move the choice. */
export default function GenUXCommandSearch({
  open,
  query,
  results,
  loading = false,
  onQueryChange,
  onSelect,
  onOpenChange,
}: GenUXCommandSearchProps) {
  const { t } = useI18n();
  const id = useId();
  const [active, setActive] = useState<string>();
  const groups = [...new Set(results.map(result => result.group))].map(name => ({
    name,
    items: results.filter(result => result.group === name),
  }));
  // Visual order, so the arrows never jump between groups.
  const ordered = groups.flatMap(group => group.items);
  const index = Math.max(
    0,
    ordered.findIndex(result => result.id === active),
  );
  const current = ordered[index];
  const optionId = current && `${id}-${index}`;
  useEffect(() => {
    if (open && optionId) document.getElementById(optionId)?.scrollIntoView({ block: 'nearest' });
  }, [open, optionId]);
  const status = loading
    ? t('Searching')
    : ordered.length
      ? t('Results: {count}', { count: ordered.length })
      : query.trim()
        ? t('No results. Try another word.')
        : t('Type to search screens and records.');
  const choose = (result: GenUXCommandResult) => {
    // Results of the previous query may still be on screen.
    if (loading) return;
    onSelect(result.id);
    onOpenChange(false);
  };
  return (
    <GenUXModal
      open={open}
      onCancel={() => onOpenChange(false)}
      footer={null}
      title={t('Search everywhere')}
      width={640}
      destroyOnHidden
      rootClassName="genux-command-search"
      afterOpenChange={shown => {
        if (shown) document.getElementById(`${id}-field`)?.focus();
        else setActive(undefined);
      }}
    >
      <GenUXInput.Search
        id={`${id}-field`}
        role="combobox"
        aria-label={t('Search everywhere')}
        aria-expanded={ordered.length > 0}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={optionId}
        autoComplete="off"
        value={query}
        onChange={event => {
          setActive(undefined);
          onQueryChange(event.target.value);
        }}
        onKeyDown={event => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            if (!ordered.length) return;
            const step = event.key === 'ArrowDown' ? 1 : -1;
            setActive(ordered[(index + step + ordered.length) % ordered.length]!.id);
          } else if (event.key === 'Enter') {
            event.preventDefault();
            if (current) choose(current);
          }
        }}
      />
      <p className="genux-command-status" role="status">
        {loading && <GenUXSpin size="small" label={t('Searching')} />}
        {status}
      </p>
      <div id={`${id}-list`} role="listbox" aria-label={t('Results')} aria-busy={loading}>
        {groups.map((group, groupIndex) => (
          <div key={group.name} role="group" aria-labelledby={`${id}-group-${groupIndex}`}>
            <span id={`${id}-group-${groupIndex}`} className="genux-command-group">
              {group.name}
            </span>
            {group.items.map(result => {
              const position = ordered.indexOf(result);
              return (
                <div
                  key={result.id}
                  id={`${id}-${position}`}
                  className="genux-command-option"
                  role="option"
                  aria-selected={position === index}
                  aria-disabled={loading || undefined}
                  // The field keeps the focus; a press must not move it.
                  onMouseDown={event => event.preventDefault()}
                  onMouseMove={() => setActive(result.id)}
                  onClick={() => choose(result)}
                >
                  {result.icon && <GenUXIcon name={result.icon} />}
                  <span>{result.label}</span>
                  {result.hint && <span className="genux-command-hint">{result.hint}</span>}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </GenUXModal>
  );
}
