import { useEffect, useState } from 'react';
import GenUXIcon, { type GenUXIconName } from './GenUXIcon';
import GenUXPill from './GenUXPill';
import { useReducedMotion } from './useReducedMotion';
import { useI18n } from './useI18n';

export type GenUXSocialProofMessage = Readonly<{ id: string; icon?: GenUXIconName; text: string }>;
export type GenUXSocialProofProps = {
  /** Measured facts from the host. The component never makes a number up. */
  messages: readonly GenUXSocialProofMessage[];
  /** Milliseconds each message stays; at least 2000. */
  interval?: number;
};

/**
 * One badge that takes turns between messages. All messages share one grid cell, so the widest
 * one sets the width. It rests under the pointer, on focus, in a hidden tab and with reduced motion.
 */
export default function GenUXSocialProof({ messages, interval = 4000 }: GenUXSocialProofProps) {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const [turn, setTurn] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [away, setAway] = useState(false);
  const rotates = messages.length > 1 && !reduced;
  const running = rotates && !hovered && !focused && !away;
  useEffect(() => {
    if (!rotates) return;
    const update = () => setAway(document.hidden);
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, [rotates]);
  useEffect(() => {
    if (!running) return;
    const pause = Number.isFinite(interval) ? Math.max(2000, interval) : 4000;
    const handle = setInterval(() => setTurn(value => value + 1), pause);
    return () => clearInterval(handle);
  }, [running, interval]);
  if (!messages.length) return null;
  const active = reduced ? 0 : turn % messages.length;
  return (
    <span
      className="genux-social-proof"
      role="group"
      aria-label={t('Product activity')}
      tabIndex={rotates ? 0 : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <GenUXPill>
        <span className="genux-social-proof-stack">
          {messages.map((message, index) => (
            <span
              key={message.id}
              data-active={index === active}
              aria-hidden={index === active ? undefined : true}
            >
              {message.icon && <GenUXIcon name={message.icon} />}
              {message.text}
            </span>
          ))}
        </span>
      </GenUXPill>
    </span>
  );
}
