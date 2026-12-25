import { useId, useState, type ReactNode } from 'react';
import { Think } from '@ant-design/x';
import GenUXButton from './GenUXButton';
import GenUXIcon, { type GenUXIconName } from './GenUXIcon';

export type GenUXThinkProps = {
  /** Short state in words, such as "Thinking" or "Checked three lists". Names the toggle. */
  title: string;
  /** The steps; removed from the page while closed. */
  children?: ReactNode;
  icon?: GenUXIconName;
  /** Work is still going on: the icon turns and the steps are marked busy. */
  loading?: boolean;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
};

/** Native Ant Design X Think with a real button as its toggle. */
export default function GenUXThink({
  title,
  children,
  icon = 'brain',
  loading = false,
  expanded,
  defaultExpanded = false,
  onExpandedChange,
}: GenUXThinkProps) {
  const contentId = useId();
  const [ownExpanded, setOwnExpanded] = useState(defaultExpanded);
  const open = expanded ?? ownExpanded;
  return (
    <Think
      className="genux-think"
      data-loading={loading || undefined}
      icon={<GenUXIcon name={icon} />}
      loading={loading && <GenUXIcon name="loading" motion="spin" />}
      expanded={open}
      // The native title row listens for clicks, so the button needs no handler of its own:
      // pointer, Enter and Space all arrive there once.
      onExpand={next => {
        setOwnExpanded(next);
        onExpandedChange?.(next);
      }}
      title={
        <GenUXButton
          fill="text"
          text={title}
          icon="caret-right"
          position="right"
          aria-expanded={open}
          aria-controls={open ? contentId : undefined}
        />
      }
    >
      <div id={contentId} className="genux-think-steps" aria-busy={loading || undefined}>
        {children}
      </div>
    </Think>
  );
}
