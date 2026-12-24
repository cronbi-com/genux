import {
  cloneElement,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useRef,
  type ComponentProps,
  type ComponentType,
  type KeyboardEventHandler,
  type ReactElement,
  type ReactNode,
  type RefAttributes,
} from 'react';
import { ConfigProvider, Tabs, type MenuProps, type TabsProps } from 'antd';
import GenUXIcon, { type GenUXIconName } from './GenUXIcon';
import { useAdaptive } from './AdaptiveProvider';
import { useI18n } from './useI18n';

export type GenUXTabsVariant = 'line' | 'card' | 'editable-card';
export type GenUXTabsPlacement = 'top' | 'bottom' | 'start' | 'end';
export type GenUXTabItem = Readonly<
  {
    key: string;
    label: ReactNode;
    children?: ReactNode;
    /** A Phosphor name or a ready node; the label still names the tab. */
    icon?: GenUXIconName | ReactElement;
    disabled?: boolean;
  } & (
    | { closable?: false; closeLabel?: undefined }
    // A close action always says which tab it closes.
    | { closable: true; closeLabel: string }
  )
>;
export interface GenUXTabsProps {
  /** Names the tab list. */
  label: string;
  items: readonly GenUXTabItem[];
  activeKey?: string;
  defaultActiveKey?: string;
  onChange?: (key: string) => void;
  variant?: GenUXTabsVariant;
  placement?: GenUXTabsPlacement;
  /** editable-card only: shows the add button. The caller appends the new item. */
  onAdd?: () => void;
  addLabel?: string;
  /** editable-card only: the caller removes the item and picks the next `activeKey`. */
  onRemove?: (key: string) => void;
  /** Content beside the tab list, on its start or end side. */
  extra?: Readonly<{ start?: ReactNode; end?: ReactNode }>;
}

type TabBarRenderer = NonNullable<TabsProps['renderTabBar']>;
type PopupRenderer = NonNullable<NonNullable<TabsProps['more']>['popupRender']>;
type NativeNode = ReactElement<ComponentProps<'button'>>;
type NativeList = ReactElement<Pick<MenuProps, 'onClick' | 'onKeyDown'>>;

type NativeKeyDown = KeyboardEventHandler<HTMLButtonElement> | undefined;

const isNode = (part: ReactNode): part is NativeNode => isValidElement(part);
const mapParts = (node: NativeNode, map: (part: NativeNode) => ReactNode) =>
  cloneElement(
    node,
    undefined,
    ...[node.props.children].flat().map(part => (isNode(part) ? map(part) : part)),
  );

/**
 * The public tab and popup render hooks hand over finished 6.6.6 elements. Two of their texts are
 * wrong for a reader: every close button shares one `removeAriaLabel`, and a focused tab gains the
 * fixed English "Tab 3 of 2", which counts disabled tabs on one side only and joins its name.
 */
const withOwnNames = (
  node: NativeNode,
  closeLabel: string | undefined,
  onTabKeyDown?: (native: NativeKeyDown) => NativeKeyDown,
) =>
  mapParts(node, part => {
    if (part.type === 'button')
      return cloneElement(part, { 'aria-label': closeLabel, title: closeLabel });
    if (part.props.role === 'tab')
      return cloneElement(
        mapParts(part, inner => (inner.props['aria-live'] ? null : inner)),
        { onKeyDown: onTabKeyDown?.(part.props.onKeyDown) },
      );
    return part;
  });

/** Native AntD Tabs: arrow keys move focus, Enter or Space opens the focused tab. */
export default function GenUXTabs({
  label,
  items,
  activeKey,
  defaultActiveKey,
  onChange,
  variant = 'line',
  placement = 'top',
  onAdd,
  addLabel,
  onRemove,
  extra,
}: GenUXTabsProps) {
  const { t } = useI18n();
  const id = useId();
  const { reducedMotion } = useAdaptive().environment;
  const rtl = useContext(ConfigProvider.ConfigContext).direction === 'rtl';
  const tabList = useRef<HTMLDivElement>(null);
  const shownKeys = useRef<readonly string[]>(null);
  /** Finds the next focus owner once the pressed control has left with its tab. */
  const handOver = useRef<() => HTMLElement | null | undefined>(null);
  // Native keeps the previous handlers while its row is moving; quick clicks need the current ones.
  const latest = useRef({ onAdd, onRemove });
  useEffect(() => {
    latest.current = { onAdd, onRemove };
  });
  const closeLabels = new Map(items.map(item => [item.key, item.closeLabel]));

  const tabButtons = () => [
    ...(tabList.current?.querySelectorAll<HTMLElement>(
      '[role="tab"]:not([aria-disabled="true"])',
    ) ?? []),
  ];
  const openTab = () => tabButtons().find(tab => tab.getAttribute('aria-selected') === 'true');
  const isAddButton = (node: Element | null) =>
    node?.matches('.ant-tabs-nav-add') === true && tabList.current?.contains(node) === true;

  // The native tab list takes no label of its own, so the name arrives with hydration, as the tabs'
  // behavior does. It composes the ref from the public tab bar hook only once: a ref callback would
  // keep the first label after a language change.
  useEffect(() => {
    tabList.current?.setAttribute('aria-label', label);
  }, [label]);

  // Native Delete and Backspace forget which tab a pointer focused: they close nothing and move on.
  const closeWithKey =
    (key: string) =>
    (native: NativeKeyDown): NativeKeyDown =>
    event => {
      if (event.key !== 'Delete' && event.key !== 'Backspace') return native?.(event);
      if (variant !== 'editable-card' || closeLabels.get(key) === undefined) return;
      event.preventDefault();
      event.stopPropagation();
      const index = tabButtons().indexOf(event.currentTarget);
      handOver.current = () =>
        tabButtons()
          .slice(0, index + 1)
          .at(-1);
      latest.current.onRemove?.(key);
    };
  const renderTabBar: TabBarRenderer = (props, DefaultTabBar) => {
    const TabBar = DefaultTabBar as ComponentType<
      ComponentProps<typeof DefaultTabBar> & RefAttributes<HTMLDivElement>
    >;
    return (
      <TabBar {...props} ref={tabList}>
        {node => {
          const key = String(node.key);
          return withOwnNames(node as NativeNode, closeLabels.get(key), closeWithKey(key));
        }}
      </TabBar>
    );
  };

  // Native closes the More list without returning focus that had moved into it.
  const focusMore = () =>
    tabList.current?.querySelector<HTMLElement>('.ant-tabs-nav-more')?.focus();
  const popupRender: PopupRenderer = menu => {
    const { onClick } = (menu as NativeList).props;
    const named = mapParts(menu as NativeNode, node =>
      withOwnNames(node, closeLabels.get(String(node.key))),
    );
    return cloneElement(named as NativeList, {
      onClick: choice => {
        onClick?.(choice);
        // Without this the same Enter would press the button that receives focus.
        choice.domEvent.preventDefault();
        focusMore();
      },
      onKeyDown: event => {
        if (event.key === 'Escape') focusMore();
      },
    });
  };

  // A closed tab takes its focus along, and native hides the pressed add button when the new tab
  // no longer fits. Focus goes on to a tab after the native list has settled its own selection.
  useEffect(() => {
    const before = shownKeys.current;
    shownKeys.current = items.map(item => item.key);
    const added = before && shownKeys.current.find(key => !before.includes(key));
    if (added && isAddButton(document.activeElement))
      handOver.current = () => document.getElementById(`${id}-tab-${added}`);
    if (!handOver.current) return;
    const frame = window.requestAnimationFrame(() => {
      // Native scrolls its row to the focused tab; the browser would move it a second time.
      const next = handOver.current?.();
      handOver.current = null;
      const active = document.activeElement;
      if (!active || active === document.body || isAddButton(active))
        next?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [items, id]);

  return (
    <Tabs
      id={id}
      className="genux-tabs"
      type={variant}
      tabPlacement={placement}
      activeKey={activeKey}
      defaultActiveKey={defaultActiveKey}
      onChange={onChange}
      hideAdd={!onAdd}
      addIcon={<GenUXIcon name="plus" />}
      removeIcon={<GenUXIcon name="x" />}
      onEdit={(target, action) => {
        if (action === 'add') latest.current.onAdd?.();
        else if (typeof target === 'string') {
          handOver.current = openTab;
          latest.current.onRemove?.(target);
        }
      }}
      locale={{ addAriaLabel: addLabel ?? t('Add tab'), dropdownAriaLabel: t('More tabs') }}
      // The selected tint fades in place (genux-tabs.css); the native bar animates its position.
      // rc-motion waits for a transition that reduced motion never runs, so panels switch at once.
      animated={{ inkBar: false, tabPane: !reducedMotion }}
      more={{
        trigger: ['click'],
        // The list has the shared menu width (genux-tabs.css), not the width of its button.
        minOverlayWidthMatchTrigger: false,
        // The button ends a row, so its list grows back over the row; a start column has room after it.
        placement: (placement === 'start') === rtl ? 'bottomRight' : 'bottomLeft',
        // Native only flips; on a narrow screen the list also has to move back into view.
        align: { overflow: { adjustX: true, adjustY: true, shiftX: true, shiftY: true } },
        transitionName: reducedMotion ? '' : 'genux-tabs-popup-motion',
        icon: (
          <>
            <span>{t('More')}</span>
            <GenUXIcon name="caret-down" />
          </>
        ),
        popupRender,
      }}
      classNames={{ popup: { root: 'genux-tabs-popup' } }}
      tabBarExtraContent={extra && { left: extra.start, right: extra.end }}
      renderTabBar={renderTabBar}
      items={items.map(({ key, label: name, children, icon, disabled, closable }) => ({
        key,
        label: name,
        children,
        icon: typeof icon === 'string' ? <GenUXIcon name={icon} /> : icon,
        disabled,
        closable: closable === true,
      }))}
    />
  );
}
