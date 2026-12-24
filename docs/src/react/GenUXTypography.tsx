import { Typography } from 'antd';
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ComponentPropsWithRef,
} from 'react';
import GenUXButton from './GenUXButton';
import GenUXInput from './GenUXInput';
import { useI18n } from './useI18n';

const root = (className = '') => ('genux-typography ' + className).trim();

export type GenUXTitleProps = Omit<
  ComponentProps<typeof Typography.Title>,
  'level' | 'component' | 'editable' | 'copyable' | 'ellipsis' | 'actions'
> & {
  level: 1 | 2 | 3 | 4 | 5;
};
export type GenUXTextProps = Omit<
  ComponentProps<typeof Typography.Text>,
  'component' | 'editable' | 'copyable' | 'ellipsis' | 'actions'
>;
export type GenUXLinkProps = Omit<
  ComponentProps<typeof Typography.Link>,
  'component' | 'editable' | 'copyable' | 'ellipsis' | 'actions' | 'href'
> & { href: string };

function Title({ className, ...props }: GenUXTitleProps) {
  return <Typography.Title {...props} className={root(className)} />;
}

function Text({ className, ...props }: GenUXTextProps) {
  return <Typography.Text {...props} className={root(className)} />;
}

function Link({ className, disabled, ...props }: GenUXLinkProps) {
  // A disabled anchor with an href can still navigate on Enter.
  if (disabled) {
    return (
      <Typography.Link
        className={root(className)}
        id={props.id}
        lang={props.lang}
        dir={props.dir}
        ref={props.ref}
        aria-label={props['aria-label']}
        aria-describedby={props['aria-describedby']}
        role="link"
        disabled
        aria-disabled="true"
        tabIndex={-1}
      >
        {props.children}
      </Typography.Link>
    );
  }
  return <Typography.Link {...props} className={root(className)} />;
}

type Disclosure = {
  rows: number;
  suffix?: string;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpand?: (expanded: boolean) => void;
  onEllipsis?: (truncated: boolean) => void;
};

type ParagraphProps = Omit<ComponentPropsWithRef<'p'>, 'children'>;
export type GenUXParagraphProps = ParagraphProps &
  ({ children: string; ellipsis: Disclosure } | { children: React.ReactNode; ellipsis?: never });

function Collapsible({
  children,
  ellipsis,
  id,
  className,
  ...props
}: ParagraphProps & { children: string; ellipsis: Disclosure }) {
  const { t } = useI18n();
  const uid = useId();
  const contentId = id ?? uid;
  const [open, setOpen] = useState(ellipsis.defaultExpanded ?? false);
  const expanded = ellipsis.expanded ?? open;
  const rows = Number.isInteger(ellipsis.rows) && ellipsis.rows > 0 ? ellipsis.rows : 1;
  const [overflows, setOverflows] = useState(false);
  const measure = useRef<HTMLSpanElement>(null);
  const collapsed = overflows && !expanded;
  const suffix =
    collapsed && rows === 1 && ellipsis.suffix && children.endsWith(ellipsis.suffix)
      ? ellipsis.suffix
      : '';
  const onEllipsis = ellipsis.onEllipsis;
  // Measure the full content independent of the visible clamp, including after a theme or width change.
  useEffect(() => {
    const node = measure.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const update = () => {
      const height = parseFloat(getComputedStyle(node).lineHeight);
      setOverflows(
        node.getBoundingClientRect().height > 0 && node.offsetHeight > Math.round(height * rows),
      );
    };
    const observer = new ResizeObserver(update);
    observer.observe(node);
    update();
    return () => observer.disconnect();
  }, [rows, children]);
  useEffect(() => {
    onEllipsis?.(collapsed);
  }, [collapsed, onEllipsis]);
  return (
    <div className="genux-typography-disclosure">
      <p {...props} id={contentId} className={root(className)}>
        <span className="genux-typography-measure" aria-hidden="true" ref={measure}>
          {children}
        </span>
        {suffix ? (
          <span className="genux-typography-file">
            <span>{children.slice(0, -suffix.length)}</span>
            <span>{suffix}</span>
          </span>
        ) : (
          <span
            className={collapsed ? 'genux-typography-clamp' : undefined}
            style={collapsed ? { WebkitLineClamp: rows } : undefined}
          >
            {children}
          </span>
        )}
      </p>
      {overflows && (
        <GenUXButton
          htmlType="button"
          fill="link"
          size="sm"
          aria-expanded={expanded}
          aria-controls={contentId}
          text={expanded ? t('Show less') : t('Show more')}
          onClick={() => {
            setOpen(!expanded);
            ellipsis.onExpand?.(!expanded);
          }}
        />
      )}
    </div>
  );
}

function Paragraph(props: GenUXParagraphProps) {
  if (props.ellipsis) return <Collapsible {...props} />;
  const { className, ellipsis: _, ...rest } = props;
  return <p {...rest} className={root(className)} />;
}

export type GenUXCopyableProps = {
  text: string;
  label: string;
  disabled?: boolean;
  onCopy?: () => void;
};

function Copyable(props: GenUXCopyableProps) {
  return <CopyAction key={props.text} {...props} />;
}
function CopyAction({ text, label, disabled, onCopy }: GenUXCopyableProps) {
  const { t } = useI18n();
  const [result, setResult] = useState<'pending' | 'copied' | 'failed'>();
  const id = useId();

  async function copy() {
    if (result === 'pending') return;
    setResult('pending');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      setResult('failed');
      return;
    }
    setResult('copied');
    onCopy?.();
  }
  return (
    <div className="genux-typography-copy">
      <span id={id}>{label}</span>
      <div className="genux-typography-row">
        <Text code dir="auto">
          {text}
        </Text>
        <GenUXButton
          htmlType="button"
          size="sm"
          fill="outline"
          text={t('Copy')}
          aria-describedby={id}
          disabled={disabled}
          onClick={copy}
        />
      </div>
      <span role="status">
        {result === 'failed'
          ? t('Could not copy. Select the text and copy it manually.')
          : result === 'copied'
            ? t('Copied')
            : result === 'pending'
              ? t('Copying…')
              : ''}
      </span>
    </div>
  );
}

export type GenUXEditableProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  disabled?: boolean;
  onCancel?: () => void;
};

function Editable({ label, value, onChange, maxLength, disabled, onCancel }: GenUXEditableProps) {
  const { t } = useI18n();
  const id = useId();
  const [draft, setDraft] = useState<string>();
  const container = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);
  const editing = draft !== undefined;
  useEffect(() => {
    if (editing) container.current?.querySelector('input')?.select();
    else if (restoreFocus.current) {
      container.current?.querySelector('button')?.focus();
      restoreFocus.current = false;
    }
  }, [editing]);
  function finish(save: boolean, restore = true) {
    restoreFocus.current = restore;
    setDraft(undefined);
    if (save && !disabled) {
      const next = draft?.trim();
      if (next && next !== value) onChange(next);
    } else onCancel?.();
  }
  return (
    <div
      className="genux-typography-edit"
      ref={container}
      onBlur={event => {
        if (editing && !event.currentTarget.contains(event.relatedTarget)) finish(true, false);
      }}
    >
      <span id={id}>{label}</span>
      {editing ? (
        <>
          <GenUXInput
            aria-labelledby={id}
            value={draft}
            disabled={disabled}
            maxLength={maxLength}
            onChange={event => setDraft(event.target.value)}
            onKeyDown={event => {
              if (
                event.nativeEvent.isComposing ||
                (event.key !== 'Enter' && event.key !== 'Escape')
              )
                return;
              event.preventDefault();
              event.stopPropagation();
              finish(event.key === 'Enter');
            }}
          />
          <div className="genux-typography-row" onMouseDown={event => event.preventDefault()}>
            <GenUXButton
              htmlType="button"
              text={t('Save')}
              size="sm"
              disabled={disabled || !draft.trim()}
              onClick={() => finish(true)}
            />
            <GenUXButton
              htmlType="button"
              text={t('Cancel')}
              size="sm"
              fill="text"
              onClick={() => finish(false)}
            />
          </div>
        </>
      ) : (
        <div className="genux-typography-row">
          <Text dir="auto">{value}</Text>
          <GenUXButton
            htmlType="button"
            text={t('Edit')}
            aria-describedby={id}
            fill="outline"
            size="sm"
            disabled={disabled}
            onClick={() => setDraft(value)}
          />
        </div>
      )}
    </div>
  );
}

/** Actions stay outside links, headings and inline text. */
const GenUXTypography = { Title, Text, Link, Paragraph, Copyable, Editable };
export default GenUXTypography;
