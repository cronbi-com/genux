import GenUXBadge from './GenUXBadge';
import GenUXFlex from './GenUXFlex';
import GenUXIcon, { type GenUXIconName } from './GenUXIcon';
import { useI18n } from './useI18n';

export type GenUXBottomBarItem = Readonly<{
  key: string;
  label: string;
  icon: GenUXIconName;
  /** Makes the item a real link. */
  href?: string;
  /** New things behind the item; more than 99 prints 99+. */
  badge?: number;
}>;
export type GenUXBottomBarProps = {
  /** Three to five destinations. */
  items: readonly GenUXBottomBarItem[];
  activeKey: string;
  onSelect?: (key: string) => void;
  /** `static` keeps the bar in the page flow, for previews. */
  position?: 'fixed' | 'static';
};

/** Phone navigation at the lower edge. The host decides on which screens it appears. */
export default function GenUXBottomBar({
  items,
  activeKey,
  onSelect,
  position = 'fixed',
}: GenUXBottomBarProps) {
  const { t } = useI18n();
  return (
    <div className="genux-bottom-bar" data-position={position}>
      <nav aria-label={t('Main navigation')}>
        <GenUXFlex as="ul" gap="none" role="list">
          {items.map(item => {
            const active = item.key === activeKey;
            const shared = {
              className: 'genux-bottom-bar-item',
              'aria-current': active ? ('page' as const) : undefined,
              onClick: () => onSelect?.(item.key),
            };
            const content = (
              <>
                {item.badge ? (
                  <GenUXBadge kind="count" label={t('New')} count={item.badge} overflowCount={99}>
                    <GenUXIcon name={item.icon} />
                  </GenUXBadge>
                ) : (
                  <GenUXIcon name={item.icon} />
                )}
                <span className="genux-bottom-bar-label">{item.label}</span>
              </>
            );
            return (
              <li key={item.key}>
                {item.href ? (
                  <a {...shared} href={item.href}>
                    {content}
                  </a>
                ) : (
                  <button {...shared} type="button">
                    {content}
                  </button>
                )}
              </li>
            );
          })}
        </GenUXFlex>
      </nav>
    </div>
  );
}
