import { useCallback, useId, useRef, useState, type ReactNode } from 'react';
import GenUXButton from './GenUXButton';
import { GenUXCheckbox } from './GenUXControls';
import { GenUXModal } from './GenUXFeedback';
import { useI18n } from './useI18n';

export type GenUXReadConsentProps = {
  /** A notice is only read; an agreement is read and accepted. */
  kind: 'agreement' | 'notice';
  checked: boolean;
  /** The text beside the box. */
  label: ReactNode;
  /** Title of the window that holds the text. */
  title: string;
  /** The full text. */
  children: ReactNode;
  onChange: (checked: boolean) => void;
};

/** A box that is ticked from the end of its text. Taking the tick away needs no window. */
export default function GenUXReadConsent({
  kind,
  checked,
  label,
  title,
  children,
  onChange,
}: GenUXReadConsentProps) {
  const { t } = useI18n();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState(false);
  const text = useRef<HTMLDivElement>(null);
  const measure = useCallback(() => {
    const node = text.current;
    // Two pixels cover fractional heights under browser zoom.
    if (node && node.scrollTop + node.clientHeight >= node.scrollHeight - 2) setRead(true);
  }, []);
  return (
    <>
      <GenUXCheckbox
        checked={checked}
        aria-haspopup={checked ? undefined : 'dialog'}
        onChange={event => {
          if (event.target.checked) {
            setRead(false);
            setOpen(true);
          } else onChange(false);
        }}
      >
        {label}
      </GenUXCheckbox>
      <GenUXModal
        open={open}
        title={title}
        rootClassName="genux-read-consent"
        onCancel={() => setOpen(false)}
        afterOpenChange={shown => {
          if (shown) measure();
        }}
        footer={
          <div className="genux-read-consent-footer">
            <p id={`${id}-hint`} role="status">
              {read ? '' : t('Scroll to the end of the text to continue.')}
            </p>
            <GenUXButton
              text={kind === 'agreement' ? t('I have read and accept') : t('I have read this')}
              disabled={!read}
              aria-describedby={`${id}-hint`}
              onClick={() => {
                setOpen(false);
                onChange(true);
              }}
            />
          </div>
        }
      >
        <div
          ref={text}
          className="genux-read-consent-text"
          role="region"
          aria-label={title}
          // The arrow and page keys must be able to scroll the text.
          tabIndex={0}
          onScroll={measure}
        >
          {children}
        </div>
      </GenUXModal>
    </>
  );
}
