import { ConfigProvider, Mentions } from 'antd';
import { useId, useRef, useState } from 'react';
import { normalizeSearch } from '../i18n';
import { useI18n } from './useI18n';

export type GenUXMentionOption = {
  /** Text inserted after the prefix; unique and without a space. */
  value: string;
  /** Readable name shown in the list. */
  label: string;
  detail?: string;
  disabled?: boolean;
};

export type GenUXMentionsProps = {
  id?: string;
  /** Visible label associated with the field. */
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly GenUXMentionOption[];
  /** The character that opens the list. */
  prefix?: string;
  placeholder?: string;
  help?: string;
  error?: string;
  status?: 'error' | 'warning';
  disabled?: boolean;
  rows?: number;
  maxLength?: number;
  /** Called once per explicit, available choice; typing alone never reports one. */
  onMention?: (option: GenUXMentionOption) => void;
};

/**
 * Native Ant Design Mentions for tagging people inside free text. Typed text stays immediate and
 * is never rewritten; a tag is inserted only on an explicit choice, and composition with an input
 * method never becomes an accidental selection.
 */
export default function GenUXMentions({
  id: suppliedId,
  label,
  value,
  onChange,
  options,
  prefix = '@',
  placeholder,
  help,
  error,
  status,
  disabled,
  rows = 3,
  maxLength,
  onMention,
}: GenUXMentionsProps) {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  const { t } = useI18n();
  const { componentDisabled } = ConfigProvider.useConfig();
  const blocked = disabled ?? componentDisabled ?? false;
  const composing = useRef(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState('');

  const matching = options.filter(
    option =>
      !search ||
      normalizeSearch([option.value, option.label, option.detail ?? ''].join(' ')).includes(
        normalizeSearch(search),
      ),
  );
  const describedBy =
    [help && `${id}-help`, error && `${id}-error`, `${id}-feedback`].filter(Boolean).join(' ') ||
    undefined;

  return (
    <div className="genux-mentions" ref={wrapper}>
      <label htmlFor={id}>{label}</label>
      <Mentions
        id={id}
        value={value}
        onChange={onChange}
        rows={rows}
        maxLength={maxLength}
        prefix={prefix}
        disabled={blocked}
        status={error ? 'error' : status}
        placeholder={placeholder}
        aria-invalid={!!error || status === 'error' || undefined}
        aria-describedby={describedBy}
        // GenUX already filters the supplied options, so the native matcher stays off.
        filterOption={false}
        options={matching.map(option => ({
          key: option.value,
          value: option.value,
          disabled: option.disabled,
          label: (
            <span className="genux-mentions-option">
              <span>{option.label}</span>
              {option.detail && <span className="genux-mentions-detail">{option.detail}</span>}
            </span>
          ),
        }))}
        onSearch={text => setSearch(text)}
        onSelect={option => {
          const chosen = options.find(item => item.value === option.value && !item.disabled);
          if (chosen) onMention?.(chosen);
          setSearch('');
        }}
        onCompositionStartCapture={() => {
          composing.current = true;
        }}
        onCompositionEndCapture={() => {
          composing.current = false;
        }}
        onKeyDownCapture={event => {
          // While an input method is composing, Enter belongs to the composition, not to the list.
          if (composing.current || event.nativeEvent.isComposing) event.stopPropagation();
        }}
        notFoundContent={<p role="status">{t('No one matches that name.')}</p>}
        classNames={{ popup: 'genux-select-popup genux-mentions-popup' }}
        getPopupContainer={() => wrapper.current ?? document.body}
      />
      {help && <p id={`${id}-help`}>{help}</p>}
      {error && (
        <p id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
      <p id={`${id}-feedback`} role="status" aria-live="polite" aria-atomic="true">
        {blocked
          ? t('Tagging is unavailable. Your text stays visible.')
          : t('Type {prefix} to tag someone. Your own text is never rewritten.', { prefix })}
      </p>
    </div>
  );
}
