import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Anchor, type AnchorProps } from 'antd';
import GenUXAffix, { type GenUXScrollTarget } from './GenUXAffix';

export type GenUXAnchorItem = Readonly<{
  key: string;
  /** Usually '#section-id'; an address outside this page opens as an ordinary link. */
  href: string;
  title: ReactNode;
  /** Nested sections; the horizontal row shows the first level only. */
  children?: readonly GenUXAnchorItem[];
}>;
export type GenUXAnchorProps = {
  /** Unique name of the navigation landmark. */
  label: string;
  items: readonly GenUXAnchorItem[];
  orientation?: 'vertical' | 'horizontal';
  /** Scroll area that holds the sections; the window by default. */
  target?: GenUXScrollTarget;
  /** Space kept above a section in CSS px; a pinned row measures its own height by default. */
  targetOffset?: number;
  /** Pins the links with GenUXAffix. */
  affix?: boolean;
  offsetTop?: number;
  /** What a click does to the address: a new entry, a replaced entry or nothing. */
  history?: 'push' | 'replace' | 'none';
  /** The current section's href; empty above the first section. */
  onChange?: (href: string) => void;
};

type NativeItems = NonNullable<AnchorProps['items']>;
// Layout effects warn during server rendering; the server has nothing to annotate.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const windowTarget: GenUXScrollTarget = () => window;

const flatten = (items: readonly GenUXAnchorItem[]): GenUXAnchorItem[] =>
  items.flatMap(item => [item, ...flatten(item.children ?? [])]);
// The span keeps AntD from repeating a plain title as a native tooltip.
const toNative = (items: readonly GenUXAnchorItem[], nested: boolean): NativeItems =>
  items.map(({ key, href, title, children }) => ({
    key,
    href,
    title: <span className="genux-anchor-title">{title}</span>,
    ...(nested && children?.length ? { children: toNative(children, nested) } : {}),
  }));
function sectionOf(href: string): HTMLElement | null {
  const mark = href.indexOf('#');
  return mark < 0 ? null : document.getElementById(href.slice(mark + 1));
}
const pageOf = (address: string) => address.split('#')[0];
const FULL_ADDRESS = /^([a-z][a-z\d+.-]*:|\/\/)/i;
/** AntD handles sections only: it would cancel mail, phone and other-page links as if they were. */
function leavesPage(link: HTMLAnchorElement) {
  const href = link.getAttribute('href') ?? '';
  if (href.startsWith('#')) return false;
  return FULL_ADDRESS.test(href) || pageOf(link.href) !== pageOf(window.location.href);
}
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Moves reading position with the scroll, as native fragment links do. */
function focusSection(section: HTMLElement) {
  if (!section.hasAttribute('tabindex')) {
    section.tabIndex = -1;
    section.setAttribute('data-genux-anchor-section', '');
    section.addEventListener(
      'blur',
      () => {
        section.removeAttribute('tabindex');
        section.removeAttribute('data-genux-anchor-section');
      },
      { once: true },
    );
  }
  section.focus({ preventScroll: true });
}

/** Native AntD Anchor in a named landmark, exact inside scaled previews and nested areas. */
export default function GenUXAnchor({
  label,
  items,
  orientation = 'vertical',
  target = windowTarget,
  offsetTop = 0,
  affix = false,
  targetOffset,
  history = 'push',
  onChange,
}: GenUXAnchorProps) {
  const [current, setCurrent] = useState('');
  const owner = useRef<HTMLElement>(null);
  const horizontal = orientation === 'horizontal';
  const state = {
    target,
    items,
    targetOffset,
    pinned: affix ? offsetTop : 0,
    row: affix && horizontal,
  };
  const latest = useRef(state);
  useIsomorphicLayoutEffect(() => {
    latest.current = state;
  });

  // One stable bridge between AntD and the scroll area. AntD 6.6.6 adds viewport distances to
  // scrollTop, which differ under a CSS transform such as the docs device preview; here both are
  // viewport distances. It also ends a jump at once when reduced motion is requested.
  const [bridge] = useState(() => {
    let clicked = false;
    let chosen = '';
    let instant = false;
    let marked = '';
    /** The scroll area, its scale, and the viewport line that sections are brought to. */
    const read = () => {
      const { target: getArea, targetOffset: given, pinned, row } = latest.current;
      const area = getArea() ?? window;
      const space = given ?? pinned + (row ? (owner.current?.offsetHeight ?? 0) : 0);
      if (!('getBoundingClientRect' in area))
        return { scroller: document.documentElement, scale: 1, line: space };
      const box = area.getBoundingClientRect();
      const scale = box.height / area.offsetHeight || 1;
      return { scroller: area, scale, line: box.top + space * scale };
    };
    const container = {
      get scrollTop() {
        const { scroller, scale } = read();
        return scroller.scrollTop * scale;
      },
      set scrollTop(value: number) {
        const { scroller, scale } = read();
        if (!instant) scroller.scrollTop = value / scale;
      },
      getBoundingClientRect: () => ({ top: read().line }),
      addEventListener: (type: string, listener: EventListener) =>
        window.addEventListener(type, listener, { capture: true, passive: true }),
      removeEventListener: (type: string, listener: EventListener) =>
        window.removeEventListener(type, listener, { capture: true }),
    } as unknown as HTMLElement;
    return {
      container: () => container,
      marked: () => marked,
      // The last sections may never reach the line. At the end of the area a clicked link that
      // stopped short stays current; otherwise the last section is.
      mark: (link: string) => {
        const { scroller, line } = read();
        const room = scroller.scrollHeight - scroller.clientHeight;
        const atEnd = room > 1 && scroller.scrollTop >= room - 1;
        if (clicked) {
          clicked = false;
          chosen = link;
          marked = link;
        } else if (atEnd) {
          const short = (sectionOf(chosen)?.getBoundingClientRect().top ?? -Infinity) >= line - 1;
          const known = flatten(latest.current.items).filter(item => sectionOf(item.href));
          marked = (short && chosen) || known[known.length - 1]?.href || link;
        } else {
          chosen = '';
          marked = link;
        }
        return marked;
      },
      go: (section: HTMLElement | null) => {
        clicked = true;
        instant = reducedMotion();
        if (!section) return;
        if (instant) {
          const { scroller, scale, line } = read();
          scroller.scrollTop += (section.getBoundingClientRect().top - line) / scale;
        }
        focusSection(section);
      },
    };
  });

  // Native links accept no attributes, so the current one is annotated after each change.
  useIsomorphicLayoutEffect(() => {
    const links = owner.current?.querySelectorAll<HTMLAnchorElement>('a.ant-anchor-link-title');
    for (const link of links ?? []) {
      if (!current || link.getAttribute('href') !== current) {
        link.removeAttribute('aria-current');
        continue;
      }
      link.setAttribute('aria-current', 'location');
      const row = link.closest<HTMLElement>('.ant-anchor');
      if (!horizontal || !row) continue;
      const start = link.offsetLeft;
      const end = start + link.offsetWidth;
      if (start < row.scrollLeft || end > row.scrollLeft + row.clientWidth)
        row.scrollTo({
          left: start - (row.clientWidth - link.offsetWidth) / 2,
          behavior: reducedMotion() ? 'instant' : 'smooth',
        });
    }
  }, [current, items, horizontal]);

  const navigation = (
    <nav
      ref={owner}
      className="genux-anchor"
      aria-label={label}
      data-orientation={orientation}
      onClickCapture={event => {
        // AntD would also cancel "open in a new tab"; both kinds of click stay with the browser.
        const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
        const link = (event.target as Element).closest('a');
        if (modified || (link && leavesPage(link))) event.stopPropagation();
      }}
    >
      {/* The row stays natively vertical: to reveal its current link, AntD's horizontal direction
          may scroll every ancestor, the page included. The skin lays the links out in a row. */}
      <Anchor
        affix={false}
        items={toNative(items, !horizontal)}
        replace={history === 'replace'}
        getContainer={bridge.container}
        getCurrentAnchor={bridge.mark}
        styles={{ root: { maxHeight: 'none' }, indicator: { display: 'none' } }}
        onClick={(event, link) => {
          // As with native fragment links, choosing the address already shown adds no entry.
          const shown = new URL(link.href, document.baseURI).href === window.location.href;
          if (history === 'none' || shown) event.preventDefault();
          bridge.go(sectionOf(link.href));
        }}
        onChange={() => {
          const href = bridge.marked();
          if (href === current) return;
          setCurrent(href);
          onChange?.(href);
        }}
      />
    </nav>
  );
  if (!affix) return navigation;
  return (
    <GenUXAffix target={target} offsetTop={offsetTop} surface={horizontal}>
      {navigation}
    </GenUXAffix>
  );
}
