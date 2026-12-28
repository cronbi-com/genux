import { useEffect, useRef, useState } from 'react';
import GenUXButton from './GenUXButton';
import GenUXIcon from './GenUXIcon';
import GenUXMenu from './GenUXMenu';
import { Drawer } from './GenUXOverlay';
import GenUXSkeleton from './GenUXSkeleton';
import { useI18n } from './useI18n';

export type GenUXDrillItem = Readonly<{
  id: string;
  label: string;
  children?: readonly GenUXDrillItem[];
}>;
export type GenUXDrillMenuProps = {
  open: boolean;
  items: readonly GenUXDrillItem[];
  loading?: boolean;
  /** Heading of the first level. */
  title: string;
  /** Reports the chosen last level, or a whole category from its "All" row. */
  onSelect: (id: string) => void;
  onOpenChange: (open: boolean) => void;
};

const allKey = (id: string) => `all:${id}`;

/** One category level at a time, for a phone. */
export default function GenUXDrillMenu({
  open,
  items,
  loading = false,
  title,
  onSelect,
  onOpenChange,
}: GenUXDrillMenuProps) {
  const { t } = useI18n();
  const [path, setPath] = useState<readonly string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const trail: GenUXDrillItem[] = [];
  let level = items;
  for (const id of path) {
    const next = level.find(item => item.id === id);
    if (!next?.children?.length) break;
    trail.push(next);
    level = next.children;
  }
  const current = trail.at(-1);
  const go = (next: readonly string[]) => {
    moved.current = true;
    setPath(next);
  };
  useEffect(() => {
    if (moved.current) heading.current?.focus();
    moved.current = false;
  }, [path]);
  const choose = (key: string) => {
    if (current && key === allKey(current.id)) onSelect(current.id);
    else {
      const item = level.find(entry => entry.id === key);
      if (!item) return;
      if (item.children?.length) return go([...trail.map(entry => entry.id), item.id]);
      onSelect(item.id);
    }
    onOpenChange(false);
  };
  return (
    <Drawer
      open={open}
      onClose={() => onOpenChange(false)}
      placement="left"
      rootClassName="genux-drill-menu"
      afterOpenChange={shown => {
        if (!shown) setPath([]);
      }}
      title={
        <h2 ref={heading} tabIndex={-1} className="genux-drill-heading">
          {current?.label ?? title}
        </h2>
      }
    >
      {current && (
        <GenUXButton
          fill="text"
          text={t('Back to {name}', { name: trail.at(-2)?.label ?? title })}
          onClick={() => go(trail.slice(0, -1).map(entry => entry.id))}
        />
      )}
      {loading ? (
        <div role="status" aria-label={t('Loading categories')}>
          <GenUXSkeleton title={false} paragraph={{ rows: 6 }} />
        </div>
      ) : (
        <GenUXMenu
          key={current?.id ?? ''}
          label={current?.label ?? title}
          mode="vertical"
          selectedKey=""
          onSelect={choose}
          items={[
            ...(current
              ? [
                  {
                    key: allKey(current.id),
                    label: t('All {category}', { category: current.label }),
                  },
                ]
              : []),
            ...level.map(item => ({
              key: item.id,
              label: item.children?.length ? (
                <span className="genux-drill-branch">
                  {item.label}
                  <GenUXIcon name="caret-right" />
                </span>
              ) : (
                item.label
              ),
            })),
          ]}
        />
      )}
    </Drawer>
  );
}
