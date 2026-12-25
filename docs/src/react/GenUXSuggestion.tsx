import { Suggestion } from '@ant-design/x';
import { useRef } from 'react';
import GenUXSender, { type GenUXSenderProps } from './GenUXSender';
import { useI18n } from './useI18n';

export type GenUXSuggestionItem = {
  /** Text committed into the composer when this command is chosen. */
  value: string;
  label: string;
  detail?: string;
  children?: readonly GenUXSuggestionItem[];
};

export type GenUXSuggestionProps = Omit<GenUXSenderProps, 'onKeyDown' | 'footer'> & {
  items: readonly GenUXSuggestionItem[];
  /** The character that opens the command list while writing. */
  trigger?: string;
  /** Called with the chosen command; the host decides what the composer then holds. */
  onCommand?: (item: GenUXSuggestionItem) => void;
};

/**
 * Ant Design X Suggestion around GenUXSender: typing the trigger offers commands while writing.
 * Opening the list never changes the draft, and choosing a command is always an explicit act — the
 * host receives the command and decides what the composer holds next.
 */
export default function GenUXSuggestion({
  items,
  trigger = '/',
  onCommand,
  onChange,
  help,
  ...sender
}: GenUXSuggestionProps) {
  const { t } = useI18n();
  // The flattened list resolves a chosen value without re-walking the tree on every keystroke.
  const flat = useRef<readonly GenUXSuggestionItem[]>([]);
  flat.current = items.flatMap(item => [item, ...(item.children ?? [])]);

  const options = items.map(item => ({
    value: item.value,
    label: (
      <span className="genux-suggestion-option">
        <span>{item.label}</span>
        {item.detail && <span className="genux-suggestion-detail">{item.detail}</span>}
      </span>
    ),
    ...(item.children
      ? {
          children: item.children.map(child => ({
            value: child.value,
            label: (
              <span className="genux-suggestion-option">
                <span>{child.label}</span>
                {child.detail && <span className="genux-suggestion-detail">{child.detail}</span>}
              </span>
            ),
          })),
        }
      : {}),
  }));

  return (
    <div className="genux-suggestion">
      <Suggestion
        items={options}
        block
        onSelect={value => {
          const chosen = flat.current.find(item => item.value === value);
          if (chosen) onCommand?.(chosen);
        }}
        classNames={{ popup: 'genux-select-popup genux-suggestion-popup' }}
      >
        {({ onTrigger, onKeyDown }) => (
          <GenUXSender
            {...sender}
            help={help ?? t('Type {trigger} to see the available commands.', { trigger })}
            onChange={next => {
              // The list opens on the trigger and closes when the draft is cleared; the text
              // itself is passed through untouched either way.
              if (next === trigger) onTrigger();
              else if (!next) onTrigger(false);
              onChange(next);
            }}
            onKeyDown={onKeyDown}
          />
        )}
      </Suggestion>
    </div>
  );
}
