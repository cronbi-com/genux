import { useId, useState } from 'react';
import GenUXButton from './GenUXButton';
import { GenUXSwitch } from './GenUXControls';
import { Drawer } from './GenUXOverlay';
import { useI18n } from './useI18n';

export type GenUXConsentCategory = Readonly<{
  id: string;
  label: string;
  description: string;
  /** Needed to run the service: always on and locked. */
  required?: boolean;
}>;
export type GenUXConsentValue = Readonly<Record<string, boolean>>;
export type GenUXConsentBannerProps = {
  open: boolean;
  categories: readonly GenUXConsentCategory[];
  /** The stored choice. A category that is missing here starts off. */
  value: GenUXConsentValue;
  onAccept: () => void;
  onReject: () => void;
  onSave: (value: GenUXConsentValue) => void;
  /** `static` keeps the banner in the page flow, for previews and settings pages. */
  position?: 'fixed' | 'static';
};

/** Accept, reject and settings with equal weight. It never blocks the page or takes the focus. */
export default function GenUXConsentBanner({
  open,
  categories,
  value,
  onAccept,
  onReject,
  onSave,
  position = 'fixed',
}: GenUXConsentBannerProps) {
  const { t } = useI18n();
  const id = useId();
  const [details, setDetails] = useState(false);
  const [draft, setDraft] = useState<GenUXConsentValue>({});
  if (!open) return null;
  const isOn = (category: GenUXConsentCategory) => !!category.required || !!draft[category.id];
  return (
    <section className="genux-consent" data-position={position} aria-labelledby={`${id}-title`}>
      <div>
        <h2 id={`${id}-title`}>{t('Your cookie choices')}</h2>
        <p>
          {t('We use required cookies to run this site. Others stay off unless you allow them.')}
        </p>
      </div>
      <div className="genux-consent-actions">
        <GenUXButton width="full" text={t('Accept all')} onClick={() => onAccept()} />
        <GenUXButton width="full" text={t('Reject optional')} onClick={() => onReject()} />
        <GenUXButton
          width="full"
          fill="outline"
          text={t('Settings')}
          aria-haspopup="dialog"
          onClick={() => {
            setDraft(value);
            setDetails(true);
          }}
        />
      </div>
      <Drawer
        open={details}
        onClose={() => setDetails(false)}
        title={t('Cookie settings')}
        rootClassName="genux-consent-drawer"
        footer={
          <GenUXButton
            width="full"
            text={t('Save my choices')}
            onClick={() => {
              setDetails(false);
              onSave(Object.fromEntries(categories.map(category => [category.id, isOn(category)])));
            }}
          />
        }
      >
        <ul className="genux-consent-list" role="list">
          {categories.map(category => (
            <li key={category.id}>
              <div>
                <strong id={`${id}-${category.id}`}>{category.label}</strong>
                <p id={`${id}-${category.id}-text`}>
                  {category.description}
                  {category.required && ` ${t('Always on.')}`}
                </p>
              </div>
              <GenUXSwitch
                checked={isOn(category)}
                disabled={category.required}
                aria-labelledby={`${id}-${category.id}`}
                aria-describedby={`${id}-${category.id}-text`}
                onChange={checked =>
                  setDraft(previous => ({ ...previous, [category.id]: checked }))
                }
              />
            </li>
          ))}
        </ul>
      </Drawer>
    </section>
  );
}
