import { Sources } from './conversation-x.js';
import { useState, type ReactNode } from 'react';
import { useI18n } from './useI18n';

export type GenUXSourceItem = { key: string; title: string; description?: string; url?: string };
export type GenUXSourcesProps = {
  label?: string;
  items: readonly GenUXSourceItem[];
  showDescriptions?: boolean;
  newTab?: boolean;
  defaultExpanded?: boolean;
  expanded?: boolean;
  onExpand?: (expanded: boolean) => void;
  emptyText?: ReactNode;
};

function webAddress(value?: string) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    // The reference can still be read as plain text.
  }
}

export default function GenUXSources({
  items,
  label,
  expanded,
  showDescriptions = true,
  newTab = false,
  defaultExpanded = false,
  onExpand,
  emptyText,
}: GenUXSourcesProps) {
  const { t } = useI18n();
  const [local, setLocal] = useState(defaultExpanded);
  const open = expanded ?? local;
  if (!items.length)
    return (
      <div className="genux-references-empty">{emptyText ?? t('No references available')}</div>
    );
  // The native title wrapper handles clicks. A button also activates it with Enter and Space.
  return (
    <Sources
      className="genux-references"
      expanded={open}
      onExpand={next => {
        if (expanded === undefined) setLocal(next);
        onExpand?.(next);
      }}
      title={
        <button type="button" className="genux-reference-toggle" aria-expanded={open}>
          {label ?? t('Sources')} ({items.length})
        </button>
      }
    >
      <ol hidden={!open}>
        {items.map(({ key, title, description, url }) => {
          const href = webAddress(url);
          return (
            <li key={key}>
              {href ? (
                <a
                  href={href}
                  target={newTab ? '_blank' : undefined}
                  rel={newTab ? 'noopener noreferrer' : undefined}
                >
                  {title}
                  {newTab ? ' ' + t('(new tab)') : ''}
                </a>
              ) : (
                <strong>{title}</strong>
              )}
              {showDescriptions && description && <div>{description}</div>}
            </li>
          );
        })}
      </ol>
    </Sources>
  );
}
