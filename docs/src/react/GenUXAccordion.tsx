import { Collapse, type CollapseProps } from 'antd';
import type { KeyboardEvent } from 'react';
import { toggleCollapseOnSpace } from './keyboard';

export type GenUXAccordionProps = CollapseProps;
export type GenUXAccordionItem = NonNullable<CollapseProps['items']>[number];

// A nested accordion shares the event with its parent, which has already answered the key.
function toggleOnce(event: KeyboardEvent<HTMLElement>) {
  if (!event.defaultPrevented) toggleCollapseOnSpace(event);
}

/** Native Collapse whose headings answer Space as well as Enter. */
export default function GenUXAccordion(props: GenUXAccordionProps) {
  return (
    <div className="genux-accordion" onKeyDownCapture={toggleOnce}>
      <Collapse {...props} />
    </div>
  );
}
