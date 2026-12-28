import { useEffect, useId, useRef, useState, type RefObject } from 'react';
import { createScanBuffer } from '../data/scan-buffer';
import GenUXButton from './GenUXButton';
import { GenUXAlert } from './GenUXFeedback';
import GenUXInput from './GenUXInput';
import GenUXPill from './GenUXPill';
import { useI18n } from './useI18n';

export type GenUXScanInputProps = {
  /** The package or shelf that receives the next scan. */
  activeLabel?: string;
  feedback?: Readonly<{ status: 'success' | 'warning' | 'error'; message: string }> | null;
  disabled?: boolean;
  /**
   * Work area whose fast scanner input is caught even while another control has the focus. A text
   * field gets its earlier value back; a rich text editor does not, so keep it outside the area.
   */
  scopeRef?: RefObject<HTMLElement | null>;
  /** Runs for every scan, repeated codes included. */
  onScan: (code: string) => void;
  /** Shows the new package button; F2 inside the work area does the same. */
  onNew?: () => void;
  /** Shows the next package button; F3 inside the work area does the same. */
  onNext?: () => void;
};

type TextField = HTMLInputElement | HTMLTextAreaElement;
const isTextField = (target: EventTarget | null): target is TextField =>
  target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

/** Puts back what a scanner overwrote; the native setter lets a controlled field see the change. */
function restore(field: TextField, value: string) {
  const type = field instanceof HTMLInputElement ? HTMLInputElement : HTMLTextAreaElement;
  Object.getOwnPropertyDescriptor(type.prototype, 'value')?.set?.call(field, value);
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

/** A field for a barcode scanner that types and ends with Enter. Typing by hand works as well. */
export default function GenUXScanInput({
  activeLabel,
  feedback,
  disabled = false,
  scopeRef,
  onScan,
  onNew,
  onNext,
}: GenUXScanInputProps) {
  const { t } = useI18n();
  const id = useId();
  const [value, setValue] = useState('');
  const actions = useRef({ onScan, onNew, onNext });
  useEffect(() => {
    actions.current = { onScan, onNew, onNext };
  });
  const submit = (code: string) => {
    if (code && !disabled) onScan(code);
    setValue('');
  };
  useEffect(() => {
    const scope = scopeRef?.current;
    if (!scope || disabled) return;
    const buffer = createScanBuffer();
    let before: { field: TextField; value: string } | null = null;
    const listen = (event: KeyboardEvent) => {
      const target = event.target as Element | null;
      if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
      const shortcut = { F2: actions.current.onNew, F3: actions.current.onNext }[event.key];
      if (shortcut) {
        event.preventDefault();
        shortcut();
        return;
      }
      // The own field submits on Enter at any speed.
      if (target?.id === `${id}-field`) return;
      if (event.key.length === 1 && buffer.starting(event.timeStamp))
        before = isTextField(target) ? { field: target, value: target.value } : null;
      const code = buffer.feed(event.key, event.timeStamp);
      if (!code) return;
      // This Enter belongs to the scanner: it must not press a button or send a form.
      event.preventDefault();
      event.stopPropagation();
      if (before) restore(before.field, before.value);
      before = null;
      actions.current.onScan(code);
    };
    scope.addEventListener('keydown', listen, true);
    return () => scope.removeEventListener('keydown', listen, true);
  }, [scopeRef, disabled, id]);
  return (
    <div className="genux-scan-input" role="group" aria-labelledby={`${id}-label`}>
      <div className="genux-scan-head">
        <label id={`${id}-label`} htmlFor={`${id}-field`}>
          {t('Scan or type a barcode')}
        </label>
        <GenUXPill id={`${id}-active`}>
          {activeLabel ? t('Active: {name}', { name: activeLabel }) : t('Nothing active')}
        </GenUXPill>
      </div>
      <GenUXInput
        id={`${id}-field`}
        value={value}
        disabled={disabled}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        enterKeyHint="done"
        aria-describedby={`${id}-active`}
        onChange={event => setValue(event.target.value)}
        onKeyDown={event => {
          if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
          event.preventDefault();
          submit(event.currentTarget.value.trim());
        }}
      />
      {(onNew || onNext) && (
        <div className="genux-scan-actions">
          {onNew && (
            <GenUXButton
              size="sm"
              fill="outline"
              text={t('New package')}
              aria-keyshortcuts={scopeRef ? 'F2' : undefined}
              disabled={disabled}
              onClick={() => onNew()}
            />
          )}
          {onNext && (
            <GenUXButton
              size="sm"
              fill="outline"
              text={t('Next package')}
              aria-keyshortcuts={scopeRef ? 'F3' : undefined}
              disabled={disabled}
              onClick={() => onNext()}
            />
          )}
        </div>
      )}
      {feedback && <GenUXAlert status={feedback.status} title={feedback.message} />}
    </div>
  );
}
