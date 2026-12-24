import { useReducedMotion } from './useReducedMotion';
import { useId, useRef, useState, useEffect } from 'react';
import GenUXMediaFrame, { type GenUXMediaFrameProps } from './GenUXMediaFrame';
import GenUXButton from './GenUXButton';
import GenUXIcon from './GenUXIcon';
import { GenUXModal } from './GenUXFeedback';
import { useI18n } from './useI18n';

type PreviewOptions = {
  preview?: boolean;
  getPreviewContainer?: (trigger: HTMLButtonElement) => HTMLElement;
};
export type GenUXImageProps = Pick<
  GenUXMediaFrameProps,
  'src' | 'alt' | 'caption' | 'fit' | 'ratio'
> &
  PreviewOptions;
export type GenUXGalleryItem = Omit<GenUXImageProps, keyof PreviewOptions> & { id: string };
export type GenUXGalleryProps = PreviewOptions & {
  items: readonly GenUXGalleryItem[];
  label?: string;
};

function Preview({
  item,
  position,
  count,
  move,
}: {
  item: GenUXGalleryItem;
  position: number;
  count: number;
  move: (step: number) => void;
}) {
  const { t } = useI18n();
  const [angle, setAngle] = useState(0);
  const [aspect, setAspect] = useState(1);
  const sideways = angle % 180 !== 0;
  const [zoom, setZoom] = useState(100);
  const [failed, setFailed] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const description = useId();
  useEffect(() => {
    const node = box.current;
    if (!node) return;
    node.scrollTop = 0;
    node.scrollLeft = 0;
    setZoom(100);
    setAngle(0);
    setFailed(false);
  }, [item.id, item.src]);
  const changeZoom = (next: number) => {
    const node = box.current;
    const ratio = next / zoom;
    if (node) {
      const x = (node.scrollLeft + node.clientWidth / 2) * ratio - node.clientWidth / 2;
      const y = (node.scrollTop + node.clientHeight / 2) * ratio - node.clientHeight / 2;
      requestAnimationFrame(() => {
        if (box.current !== node) return;
        node.scrollLeft = next === 100 ? 0 : x;
        node.scrollTop = next === 100 ? 0 : y;
      });
    }
    setZoom(next);
  };
  // Only this viewer handles keys, including when focus is on a footer action.
  useEffect(() => {
    const dialog = box.current?.closest<HTMLElement>('[role="dialog"]');
    if (!dialog) return;
    function onKey(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        (event.shiftKey && event.key !== '+')
      )
        return;
      if (event.key === '+' || event.key === '=' || event.key === '-' || event.key === '0') {
        event.preventDefault();
        changeZoom(
          event.key === '0'
            ? 100
            : Math.min(300, Math.max(100, zoom + (event.key === '-' ? -50 : 50))),
        );
      } else if (
        count > 1 &&
        (event.key === 'ArrowRight' || event.key === 'ArrowLeft') &&
        (zoom === 100 || event.target !== box.current)
      ) {
        event.preventDefault();
        move(event.key === 'ArrowRight' ? 1 : -1);
      }
    }
    dialog.addEventListener('keydown', onKey);
    return () => dialog.removeEventListener('keydown', onKey);
  });
  return (
    <div className="genux-image-viewer">
      <div
        className="genux-image-scroll"
        ref={box}
        role="region"
        tabIndex={0}
        aria-label={t('Image detail')}
        aria-describedby={description}
      >
        {failed ? (
          <p>{t('Image unavailable')}</p>
        ) : (
          <div
            className="genux-image-rotation"
            style={{ width: zoom + '%', aspectRatio: sideways ? 1 / aspect : aspect }}
          >
            <img
              src={item.src}
              onLoad={e => {
                const img = e.currentTarget;
                if (img.naturalHeight) setAspect(img.naturalWidth / img.naturalHeight);
              }}
              alt={item.alt}
              key={item.src}
              style={{
                width: sideways ? aspect * 100 + '%' : '100%',
                transform: 'translate(-50%, -50%) rotate(' + angle + 'deg)',
              }}
              onError={() => setFailed(true)}
            />
          </div>
        )}
      </div>
      <div className="genux-image-toolbar">
        <GenUXButton
          iconOnly
          icon="minus"
          size="sm"
          fill="outline"
          aria-label={t('Zoom out')}
          disabled={zoom === 100 || failed}
          onClick={() => changeZoom(zoom - 50)}
        />
        <GenUXButton
          text={zoom + '%'}
          aria-label={t('Reset zoom')}
          size="sm"
          fill="text"
          onClick={() => changeZoom(100)}
        />
        <GenUXButton
          iconOnly
          icon="plus"
          size="sm"
          fill="outline"
          aria-label={t('Zoom in')}
          disabled={zoom === 300 || failed}
          onClick={() => changeZoom(zoom + 50)}
        />
        <GenUXButton
          size="sm"
          fill="outline"
          text={t('Rotate 90°')}
          disabled={failed}
          onClick={() => {
            setAngle(v => (v + 90) % 360);
            changeZoom(100);
          }}
        />
      </div>
      <span className="genux-image-help" id={description}>
        {t('Use + or − to zoom. Scroll to see the enlarged image.')}
      </span>
      <span className="genux-image-info" role="status" aria-atomic="true">
        {item.caption || item.alt} · {zoom}%{angle ? ' · ' + angle + '°' : ''}
        {count > 1 ? ' · ' + position + ' / ' + count : ''}
      </span>
    </div>
  );
}

function Gallery({ items, preview = true, label, getPreviewContainer }: GenUXGalleryProps) {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<string>();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!preview) setOpen(false);
  }, [preview]);
  const origin = useRef<HTMLButtonElement>(null);
  const [host, setHost] = useState<HTMLElement>();
  const eligible = items.filter(
    item => item.src?.trim() && (item.alt.trim() || item.caption?.trim()),
  );
  const index = eligible.findIndex(item => item.id === active);
  const selected = eligible[index];
  const move = (step: number) =>
    setActive(eligible[(index + step + eligible.length) % eligible.length]?.id);
  const navigate = eligible.length > 1;
  return (
    <>
      <div className="genux-image-gallery" role="group" aria-label={label ?? t('Image gallery')}>
        {items.map(item => (
          <div className="genux-image-item" key={item.id}>
            <div className="genux-image-thumb">
              <GenUXMediaFrame src={item.src} alt={item.alt} fit={item.fit} ratio={item.ratio} />
              {preview && eligible.includes(item) && (
                <button
                  type="button"
                  className="genux-image-open"
                  aria-haspopup="dialog"
                  aria-label={t('Preview image') + ' · ' + (item.caption || item.alt)}
                  onClick={e => {
                    origin.current = e.currentTarget;
                    setHost(getPreviewContainer?.(e.currentTarget));
                    e.currentTarget.focus({ preventScroll: true });
                    setActive(item.id);
                    setOpen(true);
                  }}
                >
                  <span>
                    <GenUXIcon name="arrows-out-simple" />
                  </span>
                </button>
              )}
            </div>
            {item.caption && <span className="genux-image-caption">{item.caption}</span>}
          </div>
        ))}
        {!items.length && <span>{t('No images available')}</span>}
      </div>
      {selected && (
        <GenUXModal
          open={open && preview}
          getContainer={host}
          transitionName={reduced ? '' : undefined}
          maskTransitionName={reduced ? '' : undefined}
          centered
          width={760}
          title={label ?? t('Image preview')}
          destroyOnHidden
          rootClassName="genux-image-dialog"
          onCancel={event => {
            // Keep Escape from also dismissing a native dialog around this viewer.
            if (event.type === 'keydown') event.preventDefault();
            setOpen(false);
          }}
          afterClose={() => {
            if (origin.current?.isConnected) origin.current.focus({ preventScroll: true });
          }}
          footer={
            navigate ? (
              <div className="genux-image-toolbar">
                <GenUXButton
                  size="sm"
                  fill="outline"
                  text={t('Previous image')}
                  onClick={() => move(-1)}
                />
                <GenUXButton
                  size="sm"
                  fill="outline"
                  text={t('Next image')}
                  onClick={() => move(1)}
                />
              </div>
            ) : null
          }
        >
          <Preview item={selected} position={index + 1} count={eligible.length} move={move} />
        </GenUXModal>
      )}
    </>
  );
}
function Image({ preview, getPreviewContainer, ...item }: GenUXImageProps) {
  return (
    <Gallery
      items={[{ ...item, id: 'main' }]}
      preview={preview}
      getPreviewContainer={getPreviewContainer}
    />
  );
}
const GenUXImage = Object.assign(Image, { Gallery });
export default GenUXImage;
