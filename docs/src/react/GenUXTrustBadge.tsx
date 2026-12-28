import { useRef, useState, type ReactNode } from 'react';
import GenUXIcon from './GenUXIcon';
import GenUXPill from './GenUXPill';
import GenUXPopover from './GenUXPopover';

export type GenUXTrustBadgeProps = {
  label: string;
  /** Decorative mark from the host; `label` carries the name. */
  logo?: ReactNode;
  /** Turns the badge into a button that opens this explanation. */
  description?: ReactNode;
  /** `image` keeps an opaque face, so a photo behind it never lowers the contrast. */
  surface?: 'default' | 'image';
};

/** A trust mark. With a description it opens a popover; Escape closes it and returns the focus. */
export default function GenUXTrustBadge({
  label,
  logo,
  description,
  surface = 'default',
}: GenUXTrustBadgeProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const face = (
    <GenUXPill>
      <span className="genux-trust-badge-face">
        {logo && (
          <span className="genux-trust-badge-logo" aria-hidden="true">
            {logo}
          </span>
        )}
        {label}
        {description && <GenUXIcon name="caret-down" />}
      </span>
    </GenUXPill>
  );
  if (!description)
    return (
      <span className="genux-trust-badge" data-surface={surface}>
        {face}
      </span>
    );
  return (
    // Popover content is a React child here, so its keys arrive at this handler too.
    <span
      className="genux-trust-badge"
      data-surface={surface}
      onKeyDown={event => {
        if (event.key !== 'Escape' || !open) return;
        event.stopPropagation();
        setOpen(false);
        trigger.current?.focus();
      }}
    >
      <GenUXPopover
        open={open}
        onOpenChange={setOpen}
        content={<div className="genux-trust-badge-content">{description}</div>}
      >
        <button ref={trigger} type="button" aria-expanded={open}>
          {face}
        </button>
      </GenUXPopover>
    </span>
  );
}
