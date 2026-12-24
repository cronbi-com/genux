import {
  createElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import type { GraphDatum, GraphInstance, GraphLibrary } from './GenUXGraphNative';
import { loadGraphLibrary } from './graph-library';
import GenUXButton from './GenUXButton';
import GenUXIcon from './GenUXIcon';
import {
  graphDataProblem,
  itemId,
  openItems,
  publicId,
  type GenUXGraphCommonProps,
  type GraphEdge,
  type GraphItem,
  type GraphModel,
} from './GenUXGraphModel';
import { nativeTree, stillOptions, type GraphPaint, type GraphView } from './GenUXGraphViews';
import { useI18n } from './useI18n';

type Placement = {
  drawing: string;
  width: number;
  height: number;
  points: ReadonlyMap<string, readonly [number, number]>;
};
type Room = { width: number; sizes: ReadonlyMap<string, readonly [number, number]>; key: string };

/** What the first attempt has shown: too wide for the room, or room left between the columns. */
type Fit = { drawing: string; narrow: boolean; extra: number };

/** Space around the drawing, so arrows and thick links are never cut. */
const edgeRoom = 8;
/** Longest additional distance between two columns on a wide page. */
const largestExtra = 96;
const none: ReadonlySet<string> = new Set();
let sharedProbe: CanvasRenderingContext2D | null | undefined;
const canvasProbe = () =>
  (sharedProbe ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true }));

// The canvas cannot read custom properties, and color functions differ between browsers.
function canvasColor(probe: CanvasRenderingContext2D, value: string) {
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = value.trim();
  probe.fillRect(0, 0, 1, 1);
  const [red, green, blue] = probe.getImageData(0, 0, 1, 1).data;
  return `rgb(${red}, ${green}, ${blue})`;
}
function readPaint(probe: CanvasRenderingContext2D, element: Element): GraphPaint {
  const style = getComputedStyle(element);
  const color = (name: string) => canvasColor(probe, style.getPropertyValue(name));
  return {
    line: color('--muted'),
    ink: color('--ink'),
    surface: color('--panel'),
    font: style.fontFamily,
    fontSize: Number.parseFloat(style.fontSize),
  };
}
function textWidth(text: string, { font, fontSize }: GraphPaint) {
  const probe = canvasProbe();
  if (!probe) return 0;
  probe.font = `${fontSize}px ${font}`;
  return probe.measureText(text).width;
}

/** Follows the theme of the nearest provider; undefined where the browser has no canvas. */
function usePaint(element: Element | null) {
  const [paint, setPaint] = useState<GraphPaint>();
  useEffect(() => {
    const probe = element && canvasProbe();
    if (!probe) return;
    const read = () => {
      const next = readPaint(probe, element);
      setPaint(current => (JSON.stringify(current) === JSON.stringify(next) ? current : next));
    };
    read();
    const observer = new MutationObserver(read);
    for (const owner of [document.documentElement, element.closest('.genux-demo')])
      if (owner) observer.observe(owner, { attributes: true });
    return () => observer.disconnect();
  }, [element]);
  return paint;
}

/** Measures the real nodes, so text size, language and font decide the layout. */
function useRoom(list: HTMLOListElement | null, scroller: HTMLElement | null, shown: string) {
  const [room, setRoom] = useState<Room>();
  useLayoutEffect(() => {
    if (!list || !scroller || typeof ResizeObserver === 'undefined') return;
    const measure = () => {
      const width = scroller.clientWidth;
      const sizes = new Map(
        [...list.children].map(node => {
          const { dataset, offsetWidth, offsetHeight } = node as HTMLElement;
          return [dataset.node!, [offsetWidth, offsetHeight] as const];
        }),
      );
      if (width === 0 || [...sizes.values()].some(size => size[0] === 0)) return;
      const key = JSON.stringify([width, ...sizes]);
      setRoom(current => (current?.key === key ? current : { width, sizes, key }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    for (const node of list.children) observer.observe(node);
    return () => observer.disconnect();
  }, [list, scroller, shown]);
  return room;
}

const arrows: Record<string, readonly [0 | 1, 1 | -1]> = {
  ArrowRight: [0, 1],
  ArrowLeft: [0, -1],
  ArrowDown: [1, 1],
  ArrowUp: [1, -1],
};
function centre(button: HTMLElement): readonly [number, number] {
  const node = button.closest<HTMLElement>('[data-node]')!;
  return [
    node.offsetLeft + button.offsetLeft + button.offsetWidth / 2,
    node.offsetTop + button.offsetTop + button.offsetHeight / 2,
  ];
}
/** The closest button in the direction of the arrow; sideways distance counts twice. */
function nearest(from: HTMLElement, buttons: readonly HTMLElement[], key: string) {
  const [axis, sign] = arrows[key]!;
  const start = centre(from);
  let best: HTMLElement | undefined;
  let cost = Infinity;
  for (const button of buttons) {
    const end = centre(button);
    const ahead = (end[axis] - start[axis]) * sign;
    const next = ahead + 2 * Math.abs(end[1 - axis]! - start[1 - axis]!);
    if (ahead > 1 && next < cost) [best, cost] = [button, next];
  }
  return best;
}

export type GenUXGraphProps = GenUXGraphCommonProps & {
  model: GraphModel;
  view: GraphView;
  /** Levels open at the start. Setting it adds a button to every branch. */
  defaultExpandLevel?: number;
};

/**
 * Shared base of every diagram. Ant Design Charts places the nodes and draws the links on a canvas
 * hidden from assistive technology; the nodes are real buttons and the table holds all data.
 */
export default function GenUXGraph({
  title,
  description,
  kinds = [],
  selectedId,
  defaultSelectedId,
  onSelect,
  model,
  view,
  defaultExpandLevel,
}: GenUXGraphProps) {
  const { t, locale } = useI18n();
  const id = useId();
  const [ownSelected, setOwnSelected] = useState(defaultSelectedId);
  const [closed, setClosed] = useState<ReadonlySet<string>>(() =>
    defaultExpandLevel === undefined
      ? none
      : new Set(
          model.items
            .filter(item => item.children.length > 0 && item.depth >= defaultExpandLevel)
            .map(item => item.id),
        ),
  );
  const [active, setActive] = useState<string>();
  const [native, setNative] = useState<GraphLibrary | 'failed'>();
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);
  const [list, setList] = useState<HTMLOListElement | null>(null);
  const [placement, setPlacement] = useState<Placement>();
  const [fit, setFit] = useState<Fit>();
  const graph = useRef<GraphInstance>(null);
  const latest = useRef<string>(undefined);

  const problem = graphDataProblem(model, kinds);
  const shown = problem ? [] : openItems(model.items, closed);
  const shownIds = new Set(shown.map(item => item.id));
  const shownEdges = model.edges.filter(
    edge => shownIds.has(edge.source) && shownIds.has(edge.target),
  );
  const shownKey = JSON.stringify(shown.map(item => item.id));
  const paint = usePaint(scroller);
  const measured = useRoom(list, scroller, shownKey);
  // After a branch opens or closes, the old sizes stay until the new nodes are measured.
  const room =
    measured?.sizes.size === shown.length && shown.every(item => measured.sizes.has(item.id))
      ? measured
      : undefined;
  const ready = room !== undefined && paint !== undefined;

  // Only a page that shows a diagram loads the drawing library, and only in the browser.
  useEffect(() => {
    if (!ready || native) return;
    let current = true;
    loadGraphLibrary().then(
      module => current && setNative(module),
      () => current && setNative('failed'),
    );
    return () => {
      current = false;
    };
  }, [ready, native]);

  const number = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const linkText = (edge: GraphEdge) =>
    [edge.label, edge.value === undefined ? undefined : number.format(edge.value)]
      .filter(Boolean)
      .join(', ');

  // Callers often pass new arrays with equal content, which must not start a new layout.
  const shape = JSON.stringify([
    shownKey,
    model.edges.map(edge => [edge.id, edge.source, edge.target, edge.value, linkText(edge)]),
  ]);
  const drawingKey = `${room?.key}${shape}${JSON.stringify(paint)}`;
  const fitted = fit?.drawing === drawingKey ? fit : undefined;
  const current = fitted?.narrow && view.narrow ? view.narrow : view;
  const extra = fitted?.extra ?? 0;

  const place = useCallback(
    (instance: GraphInstance) => {
      // A newer drawing may have started while this one was finished.
      if (instance.destroyed || !room || latest.current !== drawingKey) return;
      const shape = [...room.sizes].map(([nodeId, size]) => {
        const [x = 0, y = 0] = instance.getElementPosition(nodeId);
        const {
          dx = -size[0] / 2,
          dy = -size[1] / 2,
          size: own,
        } = instance.getElementRenderStyle(nodeId);
        // A fishbone twig ends in its text: the node is a point and the text lies before it.
        const twig = Array.isArray(own) && own[0] < size[0] ? size[0] / 2 : 0;
        return { nodeId, size, left: x + Number(dx) - twig, top: y + Number(dy) };
      });
      const low = [Infinity, Infinity];
      const high = [-Infinity, -Infinity];
      const include = (min: ArrayLike<number>, max: ArrayLike<number>) => {
        for (const axis of [0, 1]) {
          low[axis] = Math.min(low[axis]!, min[axis]!);
          high[axis] = Math.max(high[axis]!, max[axis]!);
        }
      };
      for (const { size, left, top } of shape)
        include([left, top], [left + size[0], top + size[1]]);
      for (const edge of shownEdges) {
        const { min, max } = instance.getElementRenderBounds(edge.id);
        include(min, max);
      }
      const inner = high.map((value, axis) => Math.ceil(value - low[axis]!) + 2 * edgeRoom);
      const free = room.width - inner[0]!;
      if (free < 0 && current.narrow) {
        setFit({ drawing: drawingKey, narrow: true, extra: 0 });
        return;
      }
      const columns = new Set(shape.map(node => Math.round(node.left + node.size[0] / 2))).size;
      const more = Math.min(largestExtra, Math.floor(free / Math.max(1, columns - 1)));
      if (!fitted && current.spreads && more > edgeRoom) {
        setFit({ drawing: drawingKey, narrow: false, extra: more });
        return;
      }
      const width = Math.max(room.width, inner[0]!);
      const height = inner[1]!;
      const start = [(width - inner[0]!) / 2 + edgeRoom, edgeRoom];
      instance.setSize(width, height);
      const [left = 0, top = 0] = instance.getViewportByCanvas(low);
      void instance.translateBy([start[0]! - left, start[1]! - top], false);
      graph.current = instance;
      setPlacement({
        drawing: drawingKey,
        width,
        height,
        points: new Map(
          shape.map(node => [
            node.nodeId,
            [node.left - low[0]! + start[0]!, node.top - low[1]! + start[1]!] as const,
          ]),
        ),
      });
    },
    // `drawingKey` stands for the room, the paint and the content of the model.
    [drawingKey, current, fitted],
  );

  // The native component starts a new layout for every new props object.
  const drawing = useMemo(() => {
    if (!native || native === 'failed' || !room || !paint) return null;
    const texts = new Map(model.edges.map(edge => [edge.id, linkText(edge)]));
    const labels = { labelFill: paint.ink, labelFontFamily: paint.font, labelFontWeight: 400 };
    const own = current.options({
      model,
      sizes: room.sizes,
      extra,
      paint,
      linkText: edgeId => texts.get(edgeId) ?? '',
      textWidth: text => textWidth(text, paint),
    }) as Record<string, Record<string, Record<string, unknown>>>;
    return createElement(native[current.native], {
      ...own,
      data: current.hierarchy
        ? nativeTree(shown)
        : {
            nodes: shown.map(item => ({ id: item.id })),
            edges: shownEdges.map(({ id: edgeId, source, target, value }) => ({
              id: edgeId,
              source,
              target,
              data: { value },
            })),
          },
      ...stillOptions,
      node: {
        ...own.node,
        type: own.node?.type ?? 'rect',
        style: {
          // The native node only holds the place; the button above it is the visible one.
          fillOpacity: 0,
          lineWidth: 0,
          labelText: '',
          innerHTML: '',
          pointerEvents: 'none',
          size: (node: GraphDatum) => room.sizes.get(node.id),
          ...own.node?.style,
        },
      },
      edge: {
        ...own.edge,
        style: {
          stroke: paint.line,
          ...(current.native !== 'FlowDirectionGraph' && { lineWidth: 2 }),
          ...labels,
          labelText: (edge: GraphDatum) => texts.get(edge.id) ?? '',
          labelFontSize: paint.fontSize,
          labelBackground: true,
          labelBackgroundFill: paint.surface,
          labelBackgroundOpacity: 1,
          labelPadding: [0, 4],
          labelAutoRotate: false,
          ...own.edge?.style,
        },
        state: { selected: { stroke: paint.ink, strokeOpacity: 1, halo: false, ...labels } },
      },
      onReady: place,
    });
  }, [native, drawingKey, current, extra, place]);

  useLayoutEffect(() => {
    latest.current = drawingKey;
  }, [drawingKey]);

  const placed = placement?.drawing === drawingKey ? placement : undefined;
  const chosenId = selectedId ?? ownSelected;
  const chosen = chosenId === undefined ? undefined : itemId(chosenId);
  const selected = shown.find(item => item.id === chosen);

  useEffect(() => {
    const instance = graph.current;
    if (!placed || !instance || instance.destroyed) return;
    void instance.setElementState(
      Object.fromEntries(
        shownEdges.map(edge => [
          edge.id,
          edge.source === chosen || edge.target === chosen ? ['selected'] : [],
        ]),
      ),
      false,
    );
  }, [placed, chosen]);

  if (problem)
    return (
      <div className="genux-graph genux-graph-unavailable" role="alert">
        <p className="genux-graph-title">{title}</p>
        <p>{t('Diagram data unavailable')}</p>
        <p className="genux-graph-description">{t(problem)}</p>
      </div>
    );

  const items = new Map(model.items.map(item => [item.id, item]));
  const name = (key: string) => items.get(key)!.label;
  const names = (edges: readonly GraphEdge[], end: 'source' | 'target') =>
    edges
      .map(edge => {
        const text = linkText(edge);
        return text ? `${name(edge[end])} (${text})` : name(edge[end]);
      })
      .join(', ');
  const incoming = (item: GraphItem) => model.edges.filter(edge => edge.target === item.id);
  const outgoing = (item: GraphItem) => model.edges.filter(edge => edge.source === item.id);
  const relation = (item: GraphItem) => {
    const before = names(incoming(item), 'source');
    const after = names(outgoing(item), 'target');
    const parts = model.tree
      ? [
          before && t('Under {items}.', { items: before }),
          after && t('Contains {items}.', { items: after }),
        ]
      : [
          before && t('Comes from {items}.', { items: before }),
          after && t('Leads to {items}.', { items: after }),
        ];
    return parts.filter(Boolean).join(' ') || t('No links.');
  };
  const kindIndex = (item: GraphItem) => kinds.findIndex(kind => kind.id === item.kind);
  const hasDetail = model.items.some(item => item.detail);
  const stops = shown.flatMap(item =>
    defaultExpandLevel !== undefined && item.children.length > 0
      ? [`node:${item.id}`, `branch:${item.id}`]
      : [`node:${item.id}`],
  );
  const stop = active !== undefined && stops.includes(active) ? active : stops[0];

  const move = (event: KeyboardEvent<HTMLOListElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const from = (event.target as Element).closest('button');
    const buttons = [...event.currentTarget.querySelectorAll('button')];
    if (!from || !(event.key in arrows || event.key === 'Home' || event.key === 'End')) return;
    event.preventDefault();
    const next =
      event.key === 'Home'
        ? buttons[0]
        : event.key === 'End'
          ? buttons.at(-1)
          : placed
            ? nearest(from, buttons, event.key)
            : buttons[buttons.indexOf(from) + arrows[event.key]![1]];
    next?.focus();
  };

  return (
    <figure
      className="genux-graph"
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      data-state={native === 'failed' ? 'failed' : placed ? 'ready' : 'loading'}
    >
      <figcaption className="genux-graph-caption">
        <span id={`${id}-title`} className="genux-graph-title">
          {title}
        </span>
        {description && (
          <span id={`${id}-description`} className="genux-graph-description">
            {description}
          </span>
        )}
      </figcaption>
      {kinds.length > 0 && (
        <ul className="genux-graph-legend" aria-label={t('Legend')}>
          {kinds.map((kind, index) => (
            <li key={kind.id}>
              <span className="genux-graph-mark" data-kind={index} aria-hidden="true" />
              {kind.label}
            </li>
          ))}
        </ul>
      )}
      <div
        ref={setScroller}
        className="genux-graph-scroll"
        role="group"
        aria-label={t('{title}, diagram. Arrow keys move between the items.', { title })}
      >
        <div
          className="genux-graph-plot"
          style={
            placement && native !== 'failed'
              ? { width: placement.width, height: placement.height }
              : undefined
          }
        >
          <div className="genux-graph-canvas" aria-hidden="true">
            {drawing}
          </div>
          <ol
            ref={setList}
            className="genux-graph-nodes"
            data-placed={(placement && native !== 'failed') || undefined}
            onKeyDown={move}
          >
            {shown.map((item, index) => {
              const point = placement?.points.get(item.id);
              const open = !closed.has(item.id);
              const kind = kindIndex(item);
              const focus = (key: string) => ({
                tabIndex: stop === key ? 0 : -1,
                onFocus: () => setActive(key),
              });
              return (
                <li
                  key={item.id}
                  className="genux-graph-node"
                  data-node={item.id}
                  data-kind={kind < 0 ? undefined : kind}
                  data-selected={item === selected || undefined}
                  style={point && { left: point[0], top: point[1] }}
                >
                  <button
                    type="button"
                    className="genux-graph-press"
                    aria-pressed={item === selected}
                    aria-describedby={`${id}-${index}`}
                    {...focus(`node:${item.id}`)}
                    onClick={() => {
                      const next = item === selected ? undefined : publicId(item.id);
                      setOwnSelected(next);
                      onSelect?.(next);
                    }}
                  >
                    {kind >= 0 && (
                      <span className="genux-graph-mark" data-kind={kind} aria-hidden="true" />
                    )}
                    <span className="genux-graph-text">
                      <span className="genux-graph-label">{item.label}</span>{' '}
                      {item.detail && <span className="genux-graph-detail">{item.detail}</span>}
                    </span>
                    <GenUXIcon name="check" />
                  </button>
                  {defaultExpandLevel !== undefined && item.children.length > 0 && (
                    <GenUXButton
                      iconOnly
                      fill="text"
                      icon={open ? 'caret-down' : 'caret-right'}
                      aria-label={t('Branches of {label}', { label: item.label })}
                      aria-expanded={open}
                      {...focus(`branch:${item.id}`)}
                      onClick={() =>
                        setClosed(before => {
                          const next = new Set(before);
                          if (!next.delete(item.id)) next.add(item.id);
                          return next;
                        })
                      }
                    />
                  )}
                  <span id={`${id}-${index}`} hidden>
                    {kind >= 0 && `${kinds[kind]!.label}. `}
                    {relation(item)}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <p className="genux-graph-note" role="status">
        {native === 'failed'
          ? t('The drawing could not be loaded. The items and the table are complete.')
          : selected
            ? `${selected.label}: ${relation(selected)}`
            : t('Press an item to see its links.')}
      </p>
      <div
        className="genux-graph-table-scroll"
        role="region"
        tabIndex={0}
        aria-labelledby={`${id}-table`}
      >
        <table className="genux-graph-table">
          <caption id={`${id}-table`}>{t('{title}, all items', { title })}</caption>
          <thead>
            <tr>
              <th scope="col">{t('Item')}</th>
              {hasDetail && <th scope="col">{t('Details')}</th>}
              {kinds.length > 0 && <th scope="col">{t('Kind')}</th>}
              {model.tree && <th scope="col">{t('Level')}</th>}
              <th scope="col">{model.tree ? t('Under') : t('Leads to')}</th>
            </tr>
          </thead>
          <tbody>
            {model.items.map(item => (
              <tr key={item.id}>
                <th scope="row">{item.label}</th>
                {hasDetail && <td>{item.detail ?? '—'}</td>}
                {kinds.length > 0 && <td>{kinds[kindIndex(item)]?.label ?? '—'}</td>}
                {model.tree && <td>{number.format(item.depth + 1)}</td>}
                <td>
                  {(model.tree
                    ? names(incoming(item), 'source')
                    : names(outgoing(item), 'target')) || '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
