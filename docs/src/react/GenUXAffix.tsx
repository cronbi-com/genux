import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Affix, type AffixRef } from 'antd';

/** The scroll area to follow; a function, so a ref may still be empty while rendering. */
export type GenUXScrollTarget = () => Window | HTMLElement | null;
export type GenUXAffixProps = {
  children: ReactNode;
  /** Distance to the target's top edge in CSS px; 0 when no offset is given. */
  offsetTop?: number;
  /** Distance to the target's bottom edge in CSS px. */
  offsetBottom?: number;
  /** Defaults to the window. */
  target?: GenUXScrollTarget;
  onChange?: (affixed: boolean) => void;
  /** Opaque panel and quiet elevation while affixed; off for content with its own surface. */
  surface?: boolean;
};

type Box = Pick<DOMRect, 'top' | 'bottom' | 'left' | 'width' | 'height'>;
// Layout effects warn during server rendering; the server has nothing to measure.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const windowTarget: GenUXScrollTarget = () => window;

/**
 * Viewport box to the coordinates `position: fixed` really uses. A transformed or contained
 * ancestor (the scaled device previews, a zoomed canvas) replaces the viewport as that space,
 * while AntD 6.6.6 reads viewport boxes and writes them as fixed offsets. The probe fills the
 * fixed space, so its box gives both origin and scale; on a plain page nothing changes.
 */
function toFixedSpace(probe: HTMLElement, box: Box): Box {
  const space = probe.getBoundingClientRect();
  const scale = space.width / probe.offsetWidth || 1;
  const local = (value: number) => Math.round((value / scale) * 100) / 100;
  return {
    top: local(box.top - space.top),
    left: local(box.left - space.left),
    width: local(box.width),
    height: local(box.height),
    // AntD measures bottom offsets from window.innerHeight; the fixed space may be shorter.
    bottom: local(box.bottom - space.top) + window.innerHeight - probe.offsetHeight,
  };
}

/** Native AntD Affix with a panel surface, correct inside transformed and nested scroll areas. */
export default function GenUXAffix({
  children,
  offsetTop,
  offsetBottom,
  target = windowTarget,
  onChange,
  surface = true,
}: GenUXAffixProps) {
  const [affixed, setAffixed] = useState(false);
  const owner = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const native = useRef<AffixRef>(null);
  const latestTarget = useRef(target);
  // The target AntD sees: the caller's area measured in fixed space. Capturing on the window
  // also hears outer scroll areas, so a nested area that moves keeps its affixed content.
  const [nativeTarget] = useState(() => {
    const area = {
      getBoundingClientRect: () => {
        const element = latestTarget.current();
        return toFixedSpace(
          probe.current!,
          element && 'getBoundingClientRect' in element
            ? element.getBoundingClientRect()
            : { top: 0, left: 0, width: 0, height: 0, bottom: window.innerHeight },
        );
      },
      addEventListener: (type: string, listener: EventListener) =>
        window.addEventListener(type, listener, { capture: true, passive: true }),
      removeEventListener: (type: string, listener: EventListener) =>
        window.removeEventListener(type, listener, { capture: true }),
    } as unknown as HTMLElement;
    return () => (probe.current && latestTarget.current() ? area : null);
  });

  // AntD measures its placeholder too. The live content height replaces the held height, so
  // content that grows or wraps while affixed keeps its room.
  useIsomorphicLayoutEffect(() => {
    const place = owner.current?.querySelector<HTMLElement>(':scope > .genux-affix-place');
    if (!place) return;
    const measure = place.getBoundingClientRect.bind(place);
    place.getBoundingClientRect = () => {
      const box = measure();
      const { height } = content.current!.getBoundingClientRect();
      const { top, left, width } = box;
      return toFixedSpace(probe.current!, {
        top,
        left,
        width,
        height,
        bottom: top + height,
      }) as DOMRect;
    };
    return () => {
      Reflect.deleteProperty(place, 'getBoundingClientRect');
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    latestTarget.current = target;
  }, [target]);

  // AntD follows its own content; the area and the fixed space can also change size alone.
  useEffect(() => {
    if (typeof window.ResizeObserver !== 'function') return;
    const observer = new window.ResizeObserver(() => native.current?.updatePosition());
    const element = target();
    if (element && 'getBoundingClientRect' in element) observer.observe(element);
    if (probe.current) observer.observe(probe.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div
      ref={owner}
      className="genux-affix"
      data-affixed={affixed}
      data-affix-surface={surface}
      data-affix-edge={offsetBottom !== undefined && offsetTop === undefined ? 'bottom' : 'top'}
    >
      <span ref={probe} className="genux-affix-probe" aria-hidden="true" />
      <Affix
        ref={native}
        className="genux-affix-place"
        rootClassName="genux-affix-layer"
        offsetTop={offsetTop}
        offsetBottom={offsetBottom}
        target={nativeTarget}
        onChange={value => {
          setAffixed(value === true);
          onChange?.(value === true);
        }}
      >
        <div ref={content} className="genux-affix-content">
          {children}
        </div>
      </Affix>
    </div>
  );
}
