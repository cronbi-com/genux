import { Divider } from 'antd';
import type { ReactNode } from 'react';

export type GenUXDividerProps = {
  /**
   * A separator with text is a labelled boundary; without text it is decorative. Supplying text
   * keeps the boundary in the accessibility tree, so a section break can be announced.
   */
  text?: ReactNode;
  /** Where the text sits along a horizontal rail. */
  textPlacement?: 'start' | 'center' | 'end';
  orientation?: 'horizontal' | 'vertical';
  /** Visible rail style; a dashed or dotted rail is never the only carrier of meaning. */
  variant?: 'solid' | 'dashed' | 'dotted';
  /** Surrounding space, from the shared spacing scale. */
  size?: 'sm' | 'md' | 'lg';
};

const spacing = { sm: 'small', md: 'middle', lg: 'large' } as const;

/**
 * Native Ant Design Divider with one decision: a separator that carries text is announced as a
 * separator with a name, and a plain rail stays decorative so a screen reader is not interrupted
 * by an empty landmark. A vertical rail never carries text.
 */
export default function GenUXDivider({
  text,
  textPlacement = 'center',
  orientation = 'horizontal',
  variant = 'solid',
  size = 'md',
}: GenUXDividerProps) {
  const vertical = orientation === 'vertical';
  const named = !vertical && text != null;
  const rail = (
    <Divider
      className="genux-divider"
      orientation={orientation}
      variant={variant}
      size={spacing[size]}
      titlePlacement={vertical ? undefined : textPlacement}
    >
      {vertical ? undefined : text}
    </Divider>
  );
  // Native Divider always renders role="separator". A plain rail has nothing to announce, so it
  // leaves the accessibility tree; only a named boundary stays in it.
  // The shell carries no box of its own (display: contents), so hiding it changes nothing visually.
  return named ? (
    rail
  ) : (
    <div className="genux-divider-shell" aria-hidden="true">
      {rail}
    </div>
  );
}
