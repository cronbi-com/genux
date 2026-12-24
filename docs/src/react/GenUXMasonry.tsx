import { useLayoutEffect, useRef, type Key, type ReactNode } from 'react';
import { useI18n } from './useI18n';

export type GenUXMasonryItem = { key: Key; children: ReactNode };
export type GenUXMasonryProps = {
  label: string;
  items: readonly GenUXMasonryItem[];
  columns?: 1 | 2 | 3 | 4;
  minColumnWidth?: number;
  gutter?: number;
  emptyText?: ReactNode;
};
export default function GenUXMasonry({
  label,
  items,
  columns = 3,
  minColumnWidth = 224,
  gutter = 16,
  emptyText,
}: GenUXMasonryProps) {
  const { t } = useI18n();
  const root = useRef<HTMLDivElement>(null);
  const gap = Number.isFinite(gutter) ? Math.max(0, gutter) : 16;
  const min = Number.isFinite(minColumnWidth) ? Math.max(1, minColumnWidth) : 224;
  // Measure in local CSS pixels. A scaled preview's bounding rectangles are not layout sizes.
  useLayoutEffect(() => {
    const node = root.current;
    if (!node || !items.length || typeof ResizeObserver === 'undefined') return;
    const cells = Array.from(node.children) as HTMLElement[];
    const arrange = () => {
      const width = node.clientWidth;
      if (!width) return;
      const count = Math.max(
        1,
        Math.min(cells.length, columns, Math.floor((width + gap) / (min + gap))),
      );
      const size = (width - (count - 1) * gap) / count;
      node.dataset.columns = String(count);
      node.style.setProperty('--masonry-width', size + 'px');
      const heights = cells.map(cell => cell.offsetHeight);
      const bottoms = Array<number>(count).fill(0);
      cells.forEach((cell, index) => {
        const col = bottoms.indexOf(Math.min(...bottoms));
        cell.style.insetInlineStart = col * (size + gap) + 'px';
        cell.style.top = bottoms[col] + 'px';
        bottoms[col] += heights[index] + gap;
      });
      node.style.height = Math.max(...bottoms) - gap + 'px';
    };
    arrange();
    const observer = new ResizeObserver(arrange);
    observer.observe(node);
    cells.forEach(cell => observer.observe(cell));
    return () => {
      observer.disconnect();
      delete node.dataset.columns;
      node.style.removeProperty('--masonry-width');
      node.style.removeProperty('height');
    };
  }, [columns, gap, min, items]);
  if (!items.length) return <div>{emptyText ?? t('No cards to display')}</div>;
  return (
    <div
      ref={root}
      className="genux-masonry"
      role="list"
      aria-label={label}
      style={{ rowGap: gap }}
    >
      {items.map(item => (
        <div key={item.key} role="listitem">
          {item.children}
        </div>
      ))}
    </div>
  );
}
