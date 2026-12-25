import { Children, type HTMLAttributes, type ReactNode } from 'react';
import { Space, type SpaceProps } from 'antd';
import { genuxGap, type GenUXGap } from './GenUXFlex';

export type GenUXSpaceProps = HTMLAttributes<HTMLDivElement> & {
  gap?: GenUXGap;
  /** A different space between wrapped lines. */
  rowGap?: GenUXGap;
  orientation?: 'horizontal' | 'vertical';
  align?: SpaceProps['align'];
  /** On by default, so a horizontal set continues on the next line in a narrow place. */
  wrap?: boolean;
  /** `true` draws a hairline; a string or node is shown as written. Always decorative. */
  separator?: ReactNode;
};

/** Native AntD Space: one inline set of finished parts with an even gap. */
export default function GenUXSpace({
  gap = 'sm',
  rowGap = gap,
  orientation = 'horizontal',
  wrap = true,
  separator,
  className,
  style,
  ...rest
}: GenUXSpaceProps) {
  return (
    <Space
      {...rest}
      orientation={orientation}
      wrap={wrap}
      // The native size only knows three presets and numbers; the root style carries the tokens.
      size={0}
      style={{ columnGap: genuxGap(gap), rowGap: genuxGap(rowGap), ...style }}
      separator={
        separator === undefined || separator === null || separator === false ? undefined : (
          <span className={separator === true ? 'genux-space-line' : undefined} aria-hidden="true">
            {separator}
          </span>
        )
      }
      className={className ? `genux-space ${className}` : 'genux-space'}
    />
  );
}

export type GenUXSpaceCompactProps = Omit<HTMLAttributes<HTMLDivElement>, 'aria-label' | 'role'> & {
  /** Names the joined controls as one group. */
  label: string;
  orientation?: 'horizontal' | 'vertical';
  /** Takes the full width of the parent; a field inside fills what the others leave. */
  block?: boolean;
  /** GenUX buttons, fields and addons, each one a direct child. */
  children?: ReactNode;
};

/** Native AntD Space.Compact as a named group; GenUX buttons and fields share their inner edges. */
export function GenUXSpaceCompact({
  label,
  orientation = 'horizontal',
  className,
  children,
  ...rest
}: GenUXSpaceCompactProps) {
  return (
    <Space.Compact
      {...rest}
      role="group"
      aria-label={label}
      orientation={orientation}
      data-orientation={orientation}
      className={className ? `genux-space-compact ${className}` : 'genux-space-compact'}
    >
      {/* Neighbouring AntD solid buttons draw their divider on ::before, which is the face of a
          GenUXButton. One boxless element around each part keeps them from being neighbours;
          the native compact context still reaches the part. */}
      {Children.map(children, child =>
        child === null || typeof child === 'boolean' ? null : (
          <div className="genux-space-compact-item">{child}</div>
        ),
      )}
    </Space.Compact>
  );
}

export type GenUXSpaceAddonProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  status?: 'error' | 'warning';
  disabled?: boolean;
};

/** Native AntD Space.Addon: a short fixed text or icon joined to a field at the field's height. */
export function GenUXSpaceAddon({ className, ...rest }: GenUXSpaceAddonProps) {
  return (
    <Space.Addon
      {...rest}
      variant="filled"
      className={className ? `genux-space-addon ${className}` : 'genux-space-addon'}
    />
  );
}
