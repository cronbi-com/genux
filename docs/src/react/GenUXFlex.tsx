import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Flex, type FlexProps } from 'antd';

/** One spacing vocabulary for Grid, Flex and Space; every name reads a --space-* token. */
export type GenUXGapName = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'section';
/** A token name, or a number of CSS px for the rare size the tokens do not cover. */
export type GenUXGap = GenUXGapName | number;

/** CSS length for one gap. Tokens stay variables, so a theme change needs no new render. */
export function genuxGap(gap: GenUXGap): string {
  if (typeof gap === 'number') return `${gap}px`;
  return gap === 'none' ? '0px' : `var(--space-${gap})`;
}

export type GenUXFlexElement =
  | 'div'
  | 'section'
  | 'article'
  | 'ul'
  | 'ol'
  | 'dl'
  | 'form'
  | 'fieldset'
  | 'header'
  | 'footer';

export type GenUXFlexProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  children?: ReactNode;
  /** The element that is rendered: a list stays a list, a form stays a form. */
  as?: GenUXFlexElement;
  /** Horizontal follows the reading direction; vertical stacks. */
  orientation?: 'horizontal' | 'vertical';
  /** Space between the children, in both directions. */
  gap?: GenUXGap;
  /** A different space between wrapped or stacked lines. */
  rowGap?: GenUXGap;
  /** `true` starts a new line instead of overflowing. */
  wrap?: FlexProps['wrap'];
  justify?: CSSProperties['justifyContent'];
  align?: CSSProperties['alignItems'];
  /** How this container itself grows inside another flex container. */
  flex?: CSSProperties['flex'];
};

/** Native AntD Flex with the GenUX gap names and a typed element. */
export default function GenUXFlex({
  as = 'div',
  orientation = 'horizontal',
  gap = 'none',
  rowGap = gap,
  className,
  ...rest
}: GenUXFlexProps) {
  return (
    <Flex
      // Safari drops the list role once the bullets are hidden, so lists state it.
      role={as === 'ul' || as === 'ol' ? 'list' : undefined}
      {...rest}
      component={as}
      orientation={orientation}
      gap={rowGap === gap ? genuxGap(gap) : `${genuxGap(rowGap)} ${genuxGap(gap)}`}
      className={className ? `genux-flex ${className}` : 'genux-flex'}
    />
  );
}
