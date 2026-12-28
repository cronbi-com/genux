import { useId } from 'react';
import { GenUXAlert } from './GenUXFeedback';
import GenUXPill from './GenUXPill';
import { useI18n } from './useI18n';

export type GenUXTemplateVariable = Readonly<{ name: string; label: string; sample?: string }>;
export type GenUXVariableListProps = {
  variables: readonly GenUXTemplateVariable[];
  /** Names the active channel cannot do without. */
  required?: readonly string[];
  /** Names the text already holds. */
  used: readonly string[];
  /** The active channel, printed with the missing names. */
  channelLabel?: string;
  /** False while there is no text field to insert into. */
  canInsert?: boolean;
  /** The host inserts the name at its own caret. */
  onInsert: (name: string) => void;
};

/** Names a template may use, with a press to insert. The caret of the text field stays put. */
export default function GenUXVariableList({
  variables,
  required = [],
  used,
  channelLabel,
  canInsert = true,
  onInsert,
}: GenUXVariableListProps) {
  const { t } = useI18n();
  const id = useId();
  const missing = required.filter(name => !used.includes(name));
  return (
    <div className="genux-variables">
      {missing.length > 0 && (
        <GenUXAlert
          status="warning"
          title={
            channelLabel
              ? t('Required for {channel} but missing: {names}', {
                  channel: channelLabel,
                  names: missing.join(', '),
                })
              : t('Required but missing: {names}', { names: missing.join(', ') })
          }
        />
      )}
      {!canInsert && <p id={`${id}-locked`}>{t('Choose a text field first, then insert.')}</p>}
      <ul role="list" aria-label={t('Variables')}>
        {variables.map(variable => (
          <li key={variable.name}>
            <button
              type="button"
              aria-disabled={!canInsert}
              aria-describedby={canInsert ? undefined : `${id}-locked`}
              // The text field keeps its focus and its caret.
              onMouseDown={event => event.preventDefault()}
              onClick={() => canInsert && onInsert(variable.name)}
            >
              <span className="genux-variable-text">
                <span>{variable.label}</span>
                <code>{variable.name}</code>
                {variable.sample && (
                  <span className="genux-variable-sample">
                    {t('Example: {value}', { value: variable.sample })}
                  </span>
                )}
              </span>
              <span className="genux-variable-tags">
                {required.includes(variable.name) && (
                  <GenUXPill color="warning">{t('Required')}</GenUXPill>
                )}
                {used.includes(variable.name) && <GenUXPill>{t('Used')}</GenUXPill>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
