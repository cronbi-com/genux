import GenUXPill from './GenUXPill';
import { useI18n } from './useI18n';

export type GenUXRank = Readonly<{
  id: string;
  /** What the rank is about, such as a category name. */
  label: string;
  rank: number;
  /** How many entries the ranking has. */
  total?: number;
  href?: string;
}>;
export type GenUXRankBadgeProps = {
  ranks: readonly GenUXRank[];
  /** Names the list. */ label?: string;
};

function Laurel({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      className="genux-rank-laurel"
      data-mirrored={mirrored || undefined}
      viewBox="0 0 14 28"
      width="14"
      height="28"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 26C6 22 3.5 15 6 3" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6 3c2 1.5 2.5 3.5 1.5 6C5.5 7.5 5 5.5 6 3zM4.5 9C2 9 .8 10.5 .6 13c2.4 0 3.9-1.4 3.9-4zM5 10.5c2.3.6 3.2 2.2 2.9 4.6-2.2-.8-3.2-2.3-2.9-4.6zM5 16c-2.3.5-3.3 2-3 4.4 2.3-.4 3.4-1.9 3-4.4zM6.8 18.5c2.3-.1 3.7 1.1 4.1 3.4-2.3.2-3.7-1-4.1-3.4z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Sales ranks between two laurel branches. The first place gets the gold tone; the number says it. */
export default function GenUXRankBadge({ ranks, label }: GenUXRankBadgeProps) {
  const { t, locale } = useI18n();
  if (!ranks.length) return null;
  const number = new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US');
  return (
    <ul
      className="genux-rank-badge"
      role="list"
      aria-label={label ?? t('Sales ranks')}
      // Without links nothing inside takes focus, so the scrolling row itself does.
      tabIndex={ranks.some(rank => rank.href) ? undefined : 0}
    >
      {ranks.map(rank => (
        <li key={rank.id} data-first={rank.rank === 1 || undefined}>
          <GenUXPill
            href={rank.href}
            styles={{
              root: {
                backgroundColor: 'var(--rank-face)',
                color: 'var(--ink)',
                borderColor: 'var(--rank-edge)',
              },
            }}
          >
            <span className="genux-rank-badge-face">
              <Laurel />
              <strong>#{number.format(rank.rank)}</strong>
              <Laurel mirrored />
              <span>{rank.label}</span>
              {typeof rank.total === 'number' && (
                <span className="genux-rank-badge-total">
                  {t('of {total}', { total: number.format(rank.total) })}
                </span>
              )}
            </span>
          </GenUXPill>
        </li>
      ))}
    </ul>
  );
}
