import type { HTMLAttributes } from 'react';
import { Col, Row, type ColProps, type RowProps } from 'antd';
import { adaptivePolicy, type AntdBreakpoint } from '../adaptive/policy';
import { useAdaptive } from './AdaptiveProvider';
import { usePreviewContext } from './PreviewContext';
import { genuxGap, type GenUXGap } from './GenUXFlex';

/** xs applies from 0 px, then sm 600, md 768, lg 960, xl 1280, xxl 1600 and xxxl 1920 px. */
export type GenUXBreakpoint = AntdBreakpoint;
/** One value, or a value per breakpoint; a missing breakpoint keeps the smaller one. */
export type GenUXResponsive<T> = T | Partial<Record<GenUXBreakpoint, T>>;

export type GenUXRowProps = HTMLAttributes<HTMLDivElement> & {
  /** Space between columns and between wrapped lines. */
  gap?: GenUXResponsive<GenUXGap>;
  /** A different space between wrapped lines. */
  rowGap?: GenUXResponsive<GenUXGap>;
  align?: 'top' | 'middle' | 'bottom' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly';
  /** `false` keeps every column on one line. */
  wrap?: boolean;
};

export type GenUXColProps = HTMLAttributes<HTMLDivElement> & {
  /** Width in twenty-fourths of the row; 0 hides the column. */
  span?: GenUXResponsive<number>;
  /** Empty twenty-fourths before the column. */
  offset?: GenUXResponsive<number>;
  /** Visual order only; the DOM and Tab order stay as written. */
  order?: GenUXResponsive<number>;
  push?: GenUXResponsive<number>;
  pull?: GenUXResponsive<number>;
  /** 'auto', 'none', a growth number or a fixed size such as '240px', instead of `span`. */
  flex?: GenUXResponsive<number | string>;
};

const breakpoints = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl', 'xxxl'] as const;

/** AntD breakpoints are viewport media queries. A device mockup draws its own logical screen on
    the same page, so there the values resolve for that screen instead; everywhere else this is
    undefined and the native media queries decide. */
function useMockupWidth(): number | undefined {
  const preview = usePreviewContext();
  const { environment } = useAdaptive();
  return preview ? environment.width : undefined;
}

function valueAt<T>(values: Partial<Record<GenUXBreakpoint, T>>, width: number): T | undefined {
  let current: T | undefined;
  for (const name of breakpoints)
    if (name === 'xs' || width >= adaptivePolicy.antd[name]) current = values[name] ?? current;
  return current;
}

function nativeGutter(gap: GenUXResponsive<GenUXGap>, width?: number): RowProps['gutter'] {
  if (typeof gap !== 'object') return genuxGap(gap);
  if (width !== undefined) return genuxGap(valueAt(gap, width) ?? 'none');
  // Row's own `xs` ends where `sm` starts, so each value is carried up to the next breakpoint.
  const filled: Partial<Record<GenUXBreakpoint, string>> = {};
  let current: GenUXGap = 'none';
  for (const name of breakpoints) filled[name] = genuxGap((current = gap[name] ?? current));
  // useGutter passes strings through at every breakpoint; only its type is limited to numbers.
  return filled as unknown as RowProps['gutter'];
}

/** Native AntD Row: 24 columns, GenUX gap names and the shared breakpoints. */
export function GenUXRow({ gap = 'none', rowGap = gap, className, ...rest }: GenUXRowProps) {
  const width = useMockupWidth();
  const gutter = [nativeGutter(gap, width), nativeGutter(rowGap, width)] as RowProps['gutter'];
  return (
    <Row
      {...rest}
      gutter={gutter}
      className={className ? `genux-grid ${className}` : 'genux-grid'}
    />
  );
}

/** Native AntD Col; every measure takes one value or a value per breakpoint. */
export function GenUXCol({
  span,
  offset,
  order,
  push,
  pull,
  flex,
  className,
  ...rest
}: GenUXColProps) {
  const width = useMockupWidth();
  const native: ColProps = {};
  for (const [name, value] of Object.entries({ span, offset, order, push, pull, flex })) {
    if (value === undefined) continue;
    if (typeof value !== 'object') Object.assign(native, { [name]: value });
    else if (width !== undefined) Object.assign(native, { [name]: valueAt(value, width) });
    else
      for (const [breakpoint, measure] of Object.entries(value))
        native[breakpoint as GenUXBreakpoint] = {
          ...(native[breakpoint as GenUXBreakpoint] as object | undefined),
          [name]: measure,
        };
  }
  return (
    <Col
      {...rest}
      {...native}
      className={className ? `genux-grid-col ${className}` : 'genux-grid-col'}
    />
  );
}
