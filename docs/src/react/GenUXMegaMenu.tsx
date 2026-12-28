import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import GenUXIcon from './GenUXIcon';
import GenUXMenu from './GenUXMenu';
import GenUXPopover from './GenUXPopover';
import { useI18n } from './useI18n';

export type GenUXMegaCategory = Readonly<{
  id: string;
  label: string;
  /** The page of the whole category. */
  href?: string;
  /** Products and links of the category. */
  panel: ReactNode;
}>;
export type GenUXMegaMenuItem = Readonly<{
  key: string;
  label: string;
  /** A plain link without a panel. */
  href?: string;
  /** Own panel. An item with neither `href` nor `panel` opens the category list. */
  panel?: ReactNode;
}>;
export type GenUXMegaMenuProps = {
  items: readonly GenUXMegaMenuItem[];
  categories?: readonly GenUXMegaCategory[];
  /** The open item, or null. Leave it out to let the component keep it. */
  openKey?: string | null;
  onOpenChange?: (key: string | null) => void;
};

const openDelay = 120;
// Long enough to cross the gap, or a corner, between the button and the panel.
const closeDelay = 260;
// A pointer on its way to the panel passes other categories; only one it rests on counts.
const switchDelay = 110;
// A press meant to open must not close what the pointer opened a moment earlier.
const pressGrace = 500;

function Categories({
  label,
  categories,
  onLeave,
}: {
  label: string;
  categories: readonly GenUXMegaCategory[];
  onLeave: () => void;
}) {
  const [active, setActive] = useState(categories[0]?.id);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const shown = categories.find(category => category.id === active) ?? categories[0];
  const idAt = (target: EventTarget) =>
    (target as Element)
      .closest?.('[role="menuitem"]')
      ?.querySelector<HTMLElement>('[data-category]')?.dataset.category;
  return (
    <div className="genux-mega-categories">
      <div
        onPointerMove={event => {
          const id = idAt(event.target);
          clearTimeout(timer.current);
          if (id && id !== active) timer.current = setTimeout(() => setActive(id), switchDelay);
        }}
        onPointerLeave={() => clearTimeout(timer.current)}
        onFocusCapture={event => {
          const id = idAt(event.target);
          if (id) setActive(id);
        }}
      >
        <GenUXMenu
          label={label}
          mode="vertical"
          selectedKey={shown?.id ?? ''}
          onSelect={key => {
            setActive(key);
            if (categories.find(category => category.id === key)?.href) onLeave();
          }}
          items={categories.map(category => ({
            key: category.id,
            href: category.href,
            label: <span data-category={category.id}>{category.label}</span>,
          }))}
        />
      </div>
      <div className="genux-mega-panel" role="group" aria-label={shown?.label}>
        {shown?.panel}
      </div>
    </div>
  );
}

/** A bar whose items open wide panels of real links. Phones use GenUXDrillMenu instead. */
export default function GenUXMegaMenu({
  items,
  categories = [],
  openKey,
  onOpenChange,
}: GenUXMegaMenuProps) {
  const { t } = useI18n();
  const id = useId();
  const [local, setLocal] = useState<string | null>(null);
  const open = openKey === undefined ? local : openKey;
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const hoveredAt = useRef(-pressGrace);
  const change = (next: string | null) => {
    clearTimeout(timer.current);
    if (next === open) return;
    setLocal(next);
    onOpenChange?.(next);
  };
  // A panel opened by hover has no focus inside, so Escape is heard on the page while it is open.
  const escape = useRef<() => void>(undefined);
  useEffect(() => {
    escape.current = () => {
      change(null);
      [...(root.current?.querySelectorAll<HTMLElement>('[data-mega-key]') ?? [])]
        .find(button => button.dataset.megaKey === open)
        ?.focus();
    };
  });
  useEffect(() => {
    if (open === null) return;
    const listen = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) escape.current?.();
    };
    document.addEventListener('keydown', listen);
    return () => document.removeEventListener('keydown', listen);
  }, [open]);
  const later = (next: string | null, wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      // A person reading the panel by keyboard keeps it, wherever the mouse goes.
      const panel = open === null ? null : document.getElementById(`${id}-${open}`);
      if (panel?.querySelector(':focus-visible')) return;
      if (next !== null) hoveredAt.current = performance.now();
      change(next);
    }, wait);
  };
  return (
    <nav
      ref={root}
      className="genux-mega-menu"
      aria-label={t('Categories')}
      onBlur={event => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next as Node)) change(null);
      }}
    >
      <ul role="list">
        {items.map(item => {
          if (item.href)
            return (
              <li key={item.key}>
                <a className="genux-mega-trigger" href={item.href}>
                  {item.label}
                </a>
              </li>
            );
          const shown = open === item.key;
          return (
            <li
              key={item.key}
              onPointerEnter={event => {
                if (event.pointerType === 'mouse')
                  if (shown) clearTimeout(timer.current);
                  else later(item.key, open === null ? openDelay : switchDelay);
              }}
              onPointerLeave={event => {
                if (event.pointerType === 'mouse') later(null, closeDelay);
              }}
            >
              <GenUXPopover
                open={shown}
                trigger={[]}
                arrow={false}
                placement="bottomLeft"
                classNames={{ root: 'genux-mega-popup' }}
                // The panel follows its button in the page, so Tab walks straight into it.
                getPopupContainer={node => node.parentElement ?? document.body}
                content={
                  <div id={`${id}-${item.key}`}>
                    {item.panel ?? (
                      <Categories
                        label={item.label}
                        categories={categories}
                        onLeave={() => change(null)}
                      />
                    )}
                  </div>
                }
              >
                <button
                  type="button"
                  className="genux-mega-trigger"
                  data-mega-key={item.key}
                  aria-expanded={shown}
                  aria-controls={shown ? `${id}-${item.key}` : undefined}
                  onClick={() => {
                    if (shown && performance.now() - hoveredAt.current < pressGrace) return;
                    change(shown ? null : item.key);
                  }}
                >
                  {item.label}
                  <GenUXIcon name="caret-down" />
                </button>
              </GenUXPopover>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
