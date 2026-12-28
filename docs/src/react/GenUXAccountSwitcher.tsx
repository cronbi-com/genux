import GenUXAvatar from './GenUXAvatar';
import GenUXDropdown from './GenUXDropdown';
import GenUXIcon from './GenUXIcon';
import VisuallyHidden from './VisuallyHidden';
import { useI18n } from './useI18n';

export type GenUXAccount = Readonly<{ id: string; name: string; meta?: string; avatar?: string }>;
export type GenUXAccountSwitcherProps = {
  accounts: readonly GenUXAccount[];
  value: string;
  /** A switch is running; no other account can be chosen. */
  pending?: boolean;
  /** The host confirms unsaved work and then changes `value`. */
  onChange: (id: string) => void;
};

/** The active store and a menu of the others. A single store reads as plain information. */
export default function GenUXAccountSwitcher({
  accounts,
  value,
  pending = false,
  onChange,
}: GenUXAccountSwitcherProps) {
  const { t } = useI18n();
  const active = accounts.find(account => account.id === value);
  if (accounts.length < 2) {
    const only = active ?? accounts[0];
    if (!only) return null;
    return (
      <span className="genux-account-switcher">
        <GenUXAvatar name={only.name} src={only.avatar} size="sm" decorative />
        <span className="genux-account-text">
          <span title={only.name}>{only.name}</span>
          {only.meta && <span className="genux-account-meta">{only.meta}</span>}
        </span>
      </span>
    );
  }
  return (
    <span className="genux-account-switcher" aria-busy={pending} title={active?.name}>
      <GenUXDropdown
        label={active?.name ?? t('Choose a store')}
        leading={
          active && <GenUXAvatar name={active.name} src={active.avatar} size="sm" decorative />
        }
        disabled={pending}
        onAction={id => {
          if (!pending && id !== value) onChange(id);
        }}
        items={accounts.map(account => ({
          key: account.id,
          icon: <GenUXAvatar name={account.name} src={account.avatar} size="sm" decorative />,
          label: (
            <span className="genux-account-text">
              <span>
                {account.name}
                {account.id === value && (
                  <>
                    {' '}
                    <GenUXIcon name="check" />
                    <VisuallyHidden>{t('Current store')}</VisuallyHidden>
                  </>
                )}
              </span>
              {account.meta && <span className="genux-account-meta">{account.meta}</span>}
            </span>
          ),
        }))}
      />
      <span role="status">{pending ? t('Switching the store') : ''}</span>
    </span>
  );
}
