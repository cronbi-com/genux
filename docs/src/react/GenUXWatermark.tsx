import { Watermark } from 'antd';
import { useId, type ReactNode } from 'react';
import { useI18n } from './useI18n';

export type GenUXWatermarkProps = {
  /** Up to three short lines painted over the content. */
  lines: readonly string[];
  /**
   * The same meaning in a sentence, shown above the marked area. A watermark is a painted image:
   * without this note the status would exist only in pixels.
   */
  note: string;
  /** Space between repeats, in CSS pixels. */
  gap?: [number, number];
  rotate?: number;
  children: ReactNode;
};

// The painted text is still read by people; the project floor applies to it as well.
const MIN_FONT = 14;

/**
 * Native Ant Design Watermark with a required text note. The mark itself is decorative pixels, so
 * the status it carries is also stated in a sentence that assistive technology and a printout keep.
 */
export default function GenUXWatermark({
  lines,
  note,
  gap = [120, 120],
  rotate = -22,
  children,
}: GenUXWatermarkProps) {
  const { t } = useI18n();
  const id = useId();
  const content = lines.filter(line => line.trim()).slice(0, 3);

  return (
    <div className="genux-watermark" aria-describedby={id}>
      <p id={id} className="genux-watermark-note">
        {content.length ? note : t('This area carries no watermark.')}
      </p>
      <Watermark
        className="genux-watermark-surface"
        content={content.length ? [...content] : undefined}
        gap={gap}
        rotate={rotate}
        font={{
          fontSize: MIN_FONT,
          fontWeight: 400,
          color: 'rgba(0, 0, 0, 0.12)',
        }}
      >
        {children}
      </Watermark>
    </div>
  );
}
