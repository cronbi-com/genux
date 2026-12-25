import {
  useContext,
  useRef,
  useState,
  type HTMLAttributeAnchorTarget,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { ConfigProvider, Menu, type GetRef, type MenuProps } from 'antd';
import { useAdaptive } from './AdaptiveProvider';
import GenUXIcon, { type GenUXIconName } from './GenUXIcon';
import { useI18n } from './useI18n';

export type GenUXMenuMode = 'inline' | 'vertical' | 'horizontal';
interface MenuEntry {
  key: string;
  label: ReactNode;
  /** A Phosphor name or a ready node; the label still names the item. */
  icon?: GenUXIconName | ReactElement;
  disabled?: boolean;
}
export type GenUXMenuLeaf = Readonly<
  MenuEntry & {
    type?: undefined;
    children?: undefined;
    danger?: boolean;
    /** Renders a real link, so new tabs, copied addresses and the status bar keep working. */
    href?: string;
    target?: HTMLAttributeAnchorTarget;
  }
>;
export type GenUXMenuBranch = Readonly<
  MenuEntry & { type?: undefined; children: readonly GenUXMenuItem[] }
>;
export type GenUXMenuGroup = Readonly<{
  type: 'group';
  key: string;
  label: ReactNode;
  children: readonly GenUXMenuItem[];
}>;
export type GenUXMenuDivider = Readonly<{ type: 'divider'; key?: string }>;
export type GenUXMenuItem = GenUXMenuLeaf | GenUXMenuBranch | GenUXMenuGroup | GenUXMenuDivider;

type NativeClick = Parameters<NonNullable<MenuProps['onClick']>>[0];
export interface GenUXMenuProps {
  /** Names the menu. */
  label: string;
  items: readonly GenUXMenuItem[];
  mode?: GenUXMenuMode;
  selectedKey?: string;
  defaultSelectedKey?: string;
  /** Runs for every chosen item. With `href`, `event.preventDefault()` keeps a client router in charge. */
  onSelect?: (key: string, event: NativeClick['domEvent']) => void;
  openKeys?: readonly string[];
  defaultOpenKeys?: readonly string[];
  onOpenChange?: (keys: string[]) => void;
  /** Inline only: one icon per row. Leave it out inside GenUXLayoutSider, which decides it. */
  collapsed?: boolean;
}

type NativeItem = NonNullable<MenuProps['items']>[number];
type NativeMotion = NonNullable<MenuProps['motion']>;

// One native motion serves both kinds of submenu: a popup fades (genux-menu.css), a branch inside
// the list also grows, which needs the measured height that antd's own collapse motion uses.
const isBranchList = (node: HTMLElement) => node.classList.contains('ant-menu-inline');
const folded = (node: HTMLElement) => (isBranchList(node) ? { height: 0, opacity: 0 } : undefined);
const unfolded = (node: HTMLElement) =>
  isBranchList(node) ? { height: node.scrollHeight, opacity: 1 } : undefined;
const settled: NativeMotion['onEnterEnd'] = (node, event) =>
  !isBranchList(node) ||
  event.deadline === true ||
  ('propertyName' in event && event.propertyName === 'height');
const menuMotion: NativeMotion = {
  motionName: 'genux-menu-motion',
  onAppearStart: folded,
  onEnterStart: folded,
  onAppearActive: unfolded,
  onEnterActive: unfolded,
  onLeaveStart: node => (isBranchList(node) ? { height: node.offsetHeight } : undefined),
  onLeaveActive: folded,
  onAppearEnd: settled,
  onEnterEnd: settled,
  onLeaveEnd: settled,
  motionDeadline: 500,
};
// An empty name is rc-motion's "no motion": without transitions it would wait for an end event.
const noMotion: NativeMotion = { motionName: '' };

const overflow = { adjustX: true, adjustY: true, shiftX: true, shiftY: true };
// Same distances as GenUXDropdown: 4 px under a bar, none beside a title. A side offset would also
// push the popup out of a phone screen, where it has to cover its title.
const placements = (rtl: boolean): MenuProps['builtinPlacements'] => ({
  bottomLeft: { points: rtl ? ['tr', 'br'] : ['tl', 'bl'], offset: [0, 4], overflow },
  rightTop: { points: rtl ? ['tr', 'tl'] : ['tl', 'tr'], overflow },
});

const openPopupTitle = (list: HTMLElement) =>
  list.classList.contains('ant-menu-inline')
    ? null
    : list.querySelector<HTMLElement>('[aria-haspopup][aria-expanded="true"]');

/** The current item, or the branch that hides it, or the first item a person can use. */
function entryItem(list: HTMLElement) {
  const usable = [
    ...list.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])'),
  ];
  const shown = usable.filter(item => item.offsetHeight > 0 && !item.closest('[aria-hidden]'));
  return (
    shown.find(item => item.getAttribute('aria-current') === 'page') ??
    shown.find(item => item.parentElement?.classList.contains('ant-menu-submenu-selected')) ??
    shown[0]
  );
}

const itemKeyDown = (event: KeyboardEvent<HTMLElement>) => {
  // The item already answers Enter; the list would also file its key under open submenus.
  if (event.key === 'Enter') event.stopPropagation();
};

/** Native AntD Menu for places a person can go to; actions on one thing stay in GenUXDropdown. */
export default function GenUXMenu({
  label,
  items,
  mode = 'inline',
  selectedKey,
  defaultSelectedKey,
  onSelect,
  openKeys,
  defaultOpenKeys,
  onOpenChange,
  collapsed,
}: GenUXMenuProps) {
  const { t, locale } = useI18n();
  const { reducedMotion } = useAdaptive().environment;
  const rtl = useContext(ConfigProvider.ConfigContext).direction === 'rtl';
  const menu = useRef<GetRef<typeof Menu>>(null);
  const [ownSelected, setOwnSelected] = useState(defaultSelectedKey);
  const [nativeOpen, setNativeOpen] = useState<string[]>([]);
  const current = selectedKey ?? ownSelected;
  const branches = new Set<string>();
  const links = new Map<string, HTMLAttributeAnchorTarget | undefined>();

  const icon = (entry: MenuEntry, first: boolean) => {
    // antd replaces the class of an icon it clones, so the shared one is spelled out.
    if (typeof entry.icon === 'string')
      return <GenUXIcon name={entry.icon} className="genux-icon" />;
    if (entry.icon || !first || typeof entry.label !== 'string') return entry.icon;
    // Seen only in the collapsed rail, where native text would be cut down to this letter.
    const initial = [...entry.label][0]?.toLocaleUpperCase(locale);
    return <span className="genux-menu-initial" data-initial={initial} aria-hidden="true" />;
  };
  const convert = (list: readonly GenUXMenuItem[], first: boolean): NativeItem[] =>
    list.map((entry, index) => {
      if (entry.type === 'divider')
        return { type: 'divider', key: entry.key ?? `divider-${index}` };
      if (entry.type === 'group')
        return {
          type: 'group',
          key: entry.key,
          label: entry.label,
          children: convert(entry.children, first),
        };
      const { key, disabled } = entry;
      // A fragment keeps the whole label: a bare string becomes its first letter when collapsed.
      const name = <>{entry.label}</>;
      if (entry.children) {
        branches.add(key);
        return {
          key,
          disabled,
          icon: icon(entry, first),
          label:
            first && mode === 'horizontal' ? (
              <>
                {name}
                <GenUXIcon name="caret-down" className="genux-icon genux-menu-caret" />
              </>
            ) : (
              name
            ),
          title: typeof entry.label === 'string' ? entry.label : undefined,
          popupClassName: 'genux-menu-popup',
          children: convert(entry.children, false),
        };
      }
      const link = entry.href !== undefined && !disabled;
      const currentPage = key === current ? 'page' : undefined;
      if (link) links.set(key, entry.target);
      return {
        key,
        disabled,
        danger: entry.danger,
        icon: icon(entry, first),
        // The tooltip of the collapsed rail shows this node; the default would repeat the link itself.
        ...(first && { title: name as unknown as string }),
        ...(link
          ? {
              role: 'none',
              label: (
                <a
                  role="menuitem"
                  tabIndex={-1}
                  href={entry.href}
                  target={entry.target}
                  aria-current={currentPage}
                  // Enter is the link's own click; the item would count the key a second time.
                  onKeyDown={itemKeyDown}
                >
                  {name}
                </a>
              ),
            }
          : { label: name, 'aria-current': currentPage, onKeyDown: itemKeyDown }),
      };
    });
  const nativeItems = convert(items, true);

  const choose = ({ key, domEvent }: NativeClick) => {
    const list = menu.current?.menu?.list;
    // The popup closes with the choice; focus waits on the title that opened it.
    if (list && domEvent.target instanceof Node && !list.contains(domEvent.target))
      openPopupTitle(list)?.focus();
    // A new tab or window leaves this page, and its current item, as they are.
    const elsewhere =
      domEvent.metaKey ||
      domEvent.ctrlKey ||
      domEvent.shiftKey ||
      (links.get(key) ?? '_self') !== '_self';
    if (links.has(key) && elsewhere) return;
    setOwnSelected(key);
    onSelect?.(key, domEvent);
  };
  const handleOpenChange = (keys: string[]) => {
    // The "More" entry of a horizontal menu is native and unknown to the caller.
    setNativeOpen(keys.filter(key => !branches.has(key)));
    onOpenChange?.(keys.filter(key => branches.has(key)));
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const { target, currentTarget: list } = event;
    if (event.key === 'Tab') {
      // Leaving closes an open popup, and Tab continues from its title instead of the portal.
      const title = openPopupTitle(list);
      title?.focus();
      title?.click();
    } else if (event.key === ' ' && target instanceof Element) {
      const item = target.closest<HTMLElement>('[role="menuitem"]');
      if (!item) return;
      event.preventDefault();
      item.click();
    }
  };

  return (
    <Menu
      ref={menu}
      rootClassName="genux-menu"
      overflowedIndicatorPopupClassName="genux-menu-popup"
      aria-label={label}
      mode={mode}
      items={nativeItems}
      selectedKeys={current === undefined ? [] : [current]}
      onClick={choose}
      openKeys={openKeys && [...openKeys, ...nativeOpen]}
      defaultOpenKeys={defaultOpenKeys && [...defaultOpenKeys]}
      onOpenChange={handleOpenChange}
      {...(collapsed !== undefined && mode === 'inline' && { inlineCollapsed: collapsed })}
      triggerSubMenuAction="click"
      inlineIndent={16}
      motion={reducedMotion ? noMotion : menuMotion}
      builtinPlacements={placements(rtl)}
      expandIcon={<GenUXIcon name="caret-right" className="genux-icon" />}
      overflowedIndicator={
        <span className="genux-menu-more">
          {t('More')}
          <GenUXIcon name="caret-down" className="genux-icon genux-menu-caret" />
        </span>
      }
      tooltip={{ trigger: ['hover', 'focus'], classNames: { container: 'genux-menu-tooltip' } }}
      // The native list itself is the tab stop and shows nothing; hand focus to a real item and
      // step out of the way while one has it, so Shift+Tab leaves the menu.
      onFocus={event => {
        event.currentTarget.tabIndex = -1;
        if (event.target === event.currentTarget) entryItem(event.currentTarget)?.focus();
      }}
      onBlur={event => {
        event.currentTarget.tabIndex = 0;
      }}
      onKeyDown={handleKeyDown}
    />
  );
}
