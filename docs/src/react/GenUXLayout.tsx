import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Layout } from 'antd';
import GenUXIconButton from './GenUXIconButton';
import { useI18n } from './useI18n';

type NativePart = ComponentPropsWithoutRef<typeof Layout.Header>;
/** Every native attribute except the antd internals the adapter owns. */
type PartProps = Omit<NativePart, 'prefixCls' | 'suffixCls' | 'rootClassName' | 'hasSider'>;

/** Below this own width a Sider and readable content no longer fit side by side. */
export const layoutStackBelow = 640;

/** The nearest Layout is too narrow for columns; null until the first browser measurement. */
const NarrowLayout = createContext<boolean | null>(null);
const names = (...values: (string | undefined)[]) => values.filter(Boolean).join(' ');

export type GenUXLayoutProps = PartProps & {
  /** Own width in CSS px under which a Sider stacks with the content; 0 keeps the columns. */
  stackBelow?: number;
  /** Set it when a Sider is wrapped in another component, so the server renders the row. */
  hasSider?: boolean;
};

/** Native Layout that follows its own width, not the window. */
export function GenUXLayout({
  stackBelow = layoutStackBelow,
  hasSider,
  className,
  children,
  ...rest
}: GenUXLayoutProps) {
  const owner = useRef<HTMLElement>(null);
  const [narrow, setNarrow] = useState<boolean | null>(null);

  useLayoutEffect(() => {
    const element = owner.current;
    if (!element) return;
    // offsetWidth ignores transforms, so a scaled preview keeps its logical width.
    const measure = () => setNarrow(element.offsetWidth > 0 && element.offsetWidth < stackBelow);
    const observer =
      typeof window.ResizeObserver === 'function' ? new window.ResizeObserver(measure) : null;
    observer?.observe(element);
    measure();
    return () => observer?.disconnect();
  }, [stackBelow]);

  // antd recognises only its own Sider in the server markup; ours would start as a column.
  const direct = Children.toArray(children).some(
    child => isValidElement(child) && child.type === GenUXLayoutSider,
  );
  return (
    <NarrowLayout.Provider value={narrow}>
      <Layout
        {...rest}
        ref={owner}
        className={names('genux-layout', className)}
        hasSider={narrow ? false : (hasSider ?? (direct || undefined))}
        data-layout-narrow={narrow ?? undefined}
      >
        {children}
      </Layout>
    </NarrowLayout.Provider>
  );
}

export type GenUXLayoutHeaderProps = PartProps;
export function GenUXLayoutHeader({ className, ...rest }: GenUXLayoutHeaderProps) {
  return <Layout.Header {...rest} className={names('genux-layout-header', className)} />;
}

export type GenUXLayoutFooterProps = PartProps;
export function GenUXLayoutFooter({ className, ...rest }: GenUXLayoutFooterProps) {
  return <Layout.Footer {...rest} className={names('genux-layout-footer', className)} />;
}

export type GenUXLayoutContentProps = PartProps & {
  /** The page's single main landmark. Leave it off inside a page that already has one. */
  main?: boolean;
  /** Accessible name; without `main` it turns the content into a named region. */
  label?: string;
  /** No inner spacing, for tables, maps and nested layouts. */
  flush?: boolean;
};
export function GenUXLayoutContent({
  main = false,
  'aria-label': ariaLabel,
  label = ariaLabel,
  flush = false,
  className,
  ...rest
}: GenUXLayoutContentProps) {
  const shared = {
    ...rest,
    'aria-label': label,
    'data-layout-flush': flush || undefined,
  };
  if (main)
    return <Layout.Content {...shared} className={names('genux-layout-content', className)} />;
  // Native Content is always <main>, and a page may contain only one main landmark.
  const Part = label ? 'section' : 'div';
  return (
    <Part {...shared} className={names('ant-layout-content genux-layout-content', className)} />
  );
}

export type GenUXLayoutSiderProps = Omit<PartProps, 'title'> & {
  /** Names the complementary region and its toggle. */
  label: string;
  /** Visible heading beside the toggle; the label when omitted. */
  title?: ReactNode;
  /** Adds the toggle. */
  collapsible?: boolean;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  /** Reports the person's choice, never a change caused by the available width. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Which outer edge the Sider belongs to; write an end Sider after the content. */
  placement?: 'start' | 'end';
  /** CSS px or length; four and a half component heights when omitted. */
  width?: number | string;
  /** CSS px or length; one component height plus its spacing when omitted. */
  collapsedWidth?: number | string;
  /** `keep` leaves a rail for a Menu with icons; `hide` keeps other content mounted but hidden. */
  collapsedContent?: 'keep' | 'hide';
};

/** Native Sider, so a Menu inside still reads the collapsed state from antd's own context. */
export function GenUXLayoutSider({
  label,
  title,
  collapsible = false,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  placement = 'start',
  width,
  collapsedWidth = 'var(--genux-layout-sider-rail)',
  collapsedContent = 'keep',
  className,
  style,
  children,
  ...rest
}: GenUXLayoutSiderProps) {
  const { t } = useI18n();
  const id = useId();
  const toggleId = `${id}toggle`;
  const bodyId = `${id}body`;
  const focusInside = useRef(false);
  const narrow = useContext(NarrowLayout) === true;
  const [wideCollapsed, setWideCollapsed] = useState(defaultCollapsed);
  const [narrowOpen, setNarrowOpen] = useState(false);
  const [lastNarrow, setLastNarrow] = useState(narrow);
  // Opening the bar on a narrow width lasts for that stretch; the wide choice is kept apart.
  if (lastNarrow !== narrow) {
    setLastNarrow(narrow);
    setNarrowOpen(false);
  }
  const shown = collapsed ?? (narrow && collapsible ? !narrowOpen : wideCollapsed);
  const hidden = shown && (narrow || collapsedContent === 'hide');

  // Content that disappears must not take keyboard focus with it. Chromium already blurs it while
  // React sets `hidden`, so the last known owner is remembered instead of read back here. Focus
  // moves right after the commit, because the tooltips it opens and closes render synchronously.
  useLayoutEffect(() => {
    if (!hidden || !focusInside.current) return;
    focusInside.current = false;
    window.queueMicrotask(() => document.getElementById(toggleId)?.focus({ preventScroll: true }));
  }, [hidden, toggleId]);

  const toggle = () => {
    if (collapsed === undefined) {
      if (narrow) setNarrowOpen(shown);
      else setWideCollapsed(!shown);
    }
    onCollapsedChange?.(!shown);
  };

  // `auto` hands the stacked bar back to the column; antd writes these into inline styles.
  const length = (value: number | string) => (narrow ? 'var(--genux-layout-sider-auto)' : value);
  const open = typeof width === 'number' ? `${width}px` : width;
  return (
    <Layout.Sider
      {...rest}
      className={names('genux-layout-sider', className)}
      style={{ ...style, '--genux-layout-sider-open': open } as CSSProperties}
      aria-label={label}
      theme="light"
      trigger={null}
      collapsible={collapsible}
      collapsed={shown}
      width={length(open ?? 'var(--genux-layout-sider-width)')}
      collapsedWidth={length(collapsedWidth)}
      data-layout-placement={placement}
      data-layout-collapsible={collapsible || undefined}
      data-layout-stacked={narrow || undefined}
    >
      {(collapsible || title !== undefined) && (
        <div className="genux-layout-sider-bar">
          {collapsible && (
            <GenUXIconButton
              id={toggleId}
              icon="sidebar-simple"
              fill="text"
              aria-label={t('Expand or collapse {label}', { label })}
              title={t('Expand or collapse {label}', { label })}
              aria-expanded={!shown}
              aria-controls={bodyId}
              onClick={toggle}
            />
          )}
          <span className="genux-layout-sider-title">{title ?? label}</span>
        </div>
      )}
      <div
        id={bodyId}
        className="genux-layout-sider-body"
        hidden={hidden}
        onFocus={() => {
          focusInside.current = true;
        }}
        onBlur={() => {
          focusInside.current = false;
        }}
      >
        {children}
      </div>
    </Layout.Sider>
  );
}
