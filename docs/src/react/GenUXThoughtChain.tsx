import { ThoughtChain } from './conversation-x.js';
import { useState, type ReactNode } from 'react';
import { useI18n } from './useI18n';

export type GenUXThoughtStep = {
  key: string;
  title: string;
  status: 'success' | 'loading' | 'error' | 'abort' | 'waiting';
  detail?: ReactNode;
};
export type GenUXThoughtChainProps = {
  line?: false | 'solid' | 'dashed';
  label: string;
  items: readonly GenUXThoughtStep[];
  defaultExpandedKeys?: readonly string[];
  expandedKeys?: readonly string[];
  onExpand?: (keys: string[]) => void;
  emptyText?: ReactNode;
};
export default function GenUXThoughtChain({
  label,
  items,
  line = 'solid',
  defaultExpandedKeys = [],
  expandedKeys,
  onExpand,
  emptyText,
}: GenUXThoughtChainProps) {
  const { t } = useI18n();
  const [local, setLocal] = useState(() => [...defaultExpandedKeys]);
  const active = expandedKeys ?? local;
  const names = {
    success: t('Check complete'),
    loading: t('Checking'),
    error: t('Check failed'),
    abort: t('Check stopped'),
    waiting: t('Awaiting check'),
  };
  return (
    <div role="group" aria-label={label} className="genux-checks">
      {items.length ? (
        <ThoughtChain
          line={line}
          expandedKeys={[...active]}
          onExpand={keys => {
            if (expandedKeys === undefined) setLocal(keys);
            onExpand?.(keys);
          }}
          items={items.map(({ key, title, status, detail }) => {
            const hasDetail = detail != null && detail !== '';
            const open = active.includes(key);
            return {
              key,
              status: status === 'waiting' ? undefined : status,
              title: hasDetail ? (
                <button className="genux-check-toggle" type="button" aria-expanded={open}>
                  {title}
                </button>
              ) : (
                <strong>{title}</strong>
              ),
              description: <span aria-live="polite">{names[status]}</span>,
              collapsible: hasDetail,
              content: hasDetail ? <div hidden={!open}>{detail}</div> : undefined,
            };
          })}
        />
      ) : (
        (emptyText ?? t('No checks yet'))
      )}
    </div>
  );
}
