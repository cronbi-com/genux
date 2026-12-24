import { Descriptions } from 'antd';
import { useEffect, useRef, useState, type ReactNode, type Key } from 'react';
import { useI18n } from './useI18n';

export type GenUXDescriptionItem = {
  key: Key;
  label: ReactNode;
  children?: ReactNode;
  span?: 1 | 2 | 3 | 'filled';
};

export type GenUXDescriptionsProps = {
  title?: ReactNode;
  extra?: ReactNode;
  items: readonly GenUXDescriptionItem[];
  column?: 1 | 2 | 3;
  layout?: 'horizontal' | 'vertical';
  bordered?: boolean;
  colon?: boolean;
  size?: 'small' | 'middle' | 'default';
  emptyText?: ReactNode;
};

/** A record adapts to its own available width, including inside the preview frame. */
export default function GenUXDescriptions({
  title,
  extra,
  items,
  column = 3,
  layout = 'horizontal',
  bordered = false,
  colon = false,
  size = 'middle',
  emptyText,
}: GenUXDescriptionsProps) {
  const { t } = useI18n();
  const owner = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);
  useEffect(() => {
    const element = owner.current;
    if (!element || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setAvailable(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const columns = Math.min(column, available >= 960 ? 3 : available >= 600 ? 2 : 1);
  const narrow = available < 480;
  const fallback = emptyText ?? t('Not provided');
  const fields = items.map(({ children, span, ...item }) => ({
    ...item,
    span: typeof span === 'number' ? Math.min(columns, span) : span,
    children:
      children == null || children === '' ? (
        <span className="genux-description-missing">{fallback}</span>
      ) : (
        children
      ),
  }));
  return (
    <div
      ref={owner}
      className="genux-descriptions"
      data-columns={columns}
      data-layout={narrow ? 'vertical' : layout}
    >
      <Descriptions
        title={title}
        extra={extra}
        column={columns}
        layout={narrow ? 'vertical' : layout}
        size={size}
        colon={colon}
        bordered={bordered}
        items={fields}
      />
      {!items.length && (
        <p className="genux-description-missing">{emptyText ?? t('No details available')}</p>
      )}
    </div>
  );
}
