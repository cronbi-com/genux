import { Input, type GetProps } from 'antd';
import { Sender } from '@ant-design/x';
import { forwardRef, useId, useMemo, type ReactNode } from 'react';
import type React from 'react';
import { useI18n } from './useI18n';

type TextAreaProps = GetProps<typeof Input.TextArea>;

export type GenUXSenderProps = {
  id?: string;
  /** Visible label of the composer; it also names the text area itself. */
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Receives the trimmed message. An empty or whitespace-only draft never submits. */
  onSubmit: (message: string) => void;
  /** Offered while a message is on its way; the draft is the host's to restore. */
  onCancel?: () => void;
  sending?: boolean;
  placeholder?: string;
  help?: string;
  /** Which key sends: Enter, or Shift+Enter for a composer that keeps Enter for new lines. */
  submitOn?: 'enter' | 'shiftEnter';
  disabled?: boolean;
  readOnly?: boolean;
  maxRows?: number;
  /** Extra content under the field, such as a suggestion list. */
  footer?: ReactNode;
  /** Lets a composer extension, such as Suggestion, see keys before the field handles them. */
  onKeyDown?: (event: React.KeyboardEvent) => void | false;
};

/**
 * Ant Design X Sender with a named text area and one submit contract: a message is sent only when
 * it holds something, the draft is never cleared by the component, and sending can be cancelled
 * without losing what was typed.
 */
export default function GenUXSender({
  id: suppliedId,
  label,
  value,
  onChange,
  onSubmit,
  onCancel,
  sending = false,
  placeholder,
  help,
  submitOn = 'enter',
  disabled = false,
  readOnly = false,
  maxRows = 6,
  footer,
  onKeyDown,
}: GenUXSenderProps) {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  const { t } = useI18n();
  const ready = value.trim().length > 0;
  const describedBy = [help && `${id}-help`, `${id}-status`].filter(Boolean).join(' ');

  // Native Sender renders its own text area and does not forward a name to it, so the field is
  // supplied here with the label and guidance already attached.
  const NamedInput = useMemo(
    () =>
      forwardRef<unknown, TextAreaProps>(function NamedTextArea(props, ref) {
        return (
          <Input.TextArea
            {...props}
            ref={ref as React.Ref<React.ComponentRef<typeof Input.TextArea>>}
            id={id}
            aria-label={label}
            aria-describedby={describedBy}
          />
        );
      }),
    [id, label, describedBy],
  );

  return (
    <div className="genux-sender">
      <label htmlFor={id}>{label}</label>
      <Sender
        value={value}
        onChange={next => onChange(next)}
        onSubmit={message => {
          // The component never clears the draft; the host decides what survives a failed send.
          if (ready && !sending) onSubmit(message.trim());
        }}
        onCancel={onCancel}
        onKeyDown={onKeyDown}
        loading={sending}
        disabled={disabled}
        readOnly={readOnly}
        submitType={submitOn}
        placeholder={placeholder}
        autoSize={{ minRows: 2, maxRows }}
        components={{ input: NamedInput }}
        // Native Sender renders its send and cancel actions as unnamed icon buttons, so the slot
        // is rebuilt here with the same native components and a readable name on each.
        suffix={(_node, { components }) =>
          sending ? (
            <components.LoadingButton aria-label={t('Cancel sending')} />
          ) : (
            <components.SendButton aria-label={t('Send message')} />
          )
        }
        footer={footer ? () => footer : undefined}
        classNames={{ root: 'genux-sender-control' }}
      />
      {help && <p id={`${id}-help`}>{help}</p>}
      <p id={`${id}-status`} role="status" aria-live="polite" aria-atomic="true">
        {disabled || readOnly
          ? t('This conversation is read-only. Your text stays visible.')
          : sending
            ? t('Sending. You can cancel without losing your text.')
            : ready
              ? submitOn === 'enter'
                ? t('Press Enter to send, or Shift and Enter for a new line.')
                : t('Press Shift and Enter to send; Enter starts a new line.')
              : t('Write a message. An empty message is never sent.')}
      </p>
    </div>
  );
}
