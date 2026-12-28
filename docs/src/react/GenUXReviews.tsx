import type { ReactNode } from 'react';
import GenUXAvatar from './GenUXAvatar';
import GenUXButton from './GenUXButton';
import { GenUXSelect } from './GenUXControls';
import GenUXEmptyState from './GenUXEmptyState';
import GenUXImage from './GenUXImage';
import { GenUXCheckablePill } from './GenUXPill';
import GenUXProgress from './GenUXProgress';
import GenUXRate from './GenUXRate';
import GenUXSkeleton from './GenUXSkeleton';
import { formatWhen } from '../data/commerce-format';
import { useI18n } from './useI18n';

export type GenUXReviewScore = 1 | 2 | 3 | 4 | 5;
export type GenUXReviewSort = 'relevant' | 'newest' | 'highest' | 'lowest';
export type GenUXReview = Readonly<{
  id: string;
  /** The name to print. Shorten it before passing it if the buyer asked for that. */
  author: string;
  date: string | Date;
  rating: number;
  text: string;
  photos?: readonly Readonly<{ src: string; alt: string }>[];
  reply?: Readonly<{ author: string; text: string; date?: string | Date }>;
}>;
export type GenUXReviewFilter = Readonly<{
  rating?: GenUXReviewScore | null;
  withPhotos?: boolean;
  tags?: readonly string[];
}>;
export type GenUXReviewsProps = {
  summary: Readonly<{
    average: number;
    count: number;
    distribution: Readonly<Record<GenUXReviewScore, number>>;
  }>;
  /** The page of reviews that already matches `filter` and `sort`. */
  reviews: readonly GenUXReview[];
  sort: GenUXReviewSort;
  filter: GenUXReviewFilter;
  onSortChange: (sort: GenUXReviewSort) => void;
  onFilterChange: (filter: GenUXReviewFilter) => void;
  tags?: readonly Readonly<{ id: string; label: string }>[];
  loading?: boolean;
  /** Paging or a link to all reviews. */
  footer?: ReactNode;
};

const scores = [5, 4, 3, 2, 1] as const;
const keep = () => {};

/** Score summary, filters and buyer reviews. The host filters, sorts and pages the list. */
export default function GenUXReviews({
  summary,
  reviews,
  sort,
  filter,
  onSortChange,
  onFilterChange,
  tags = [],
  loading = false,
  footer,
}: GenUXReviewsProps) {
  const { t, locale } = useI18n();
  const format = new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
    maximumFractionDigits: 1,
  });
  if (!loading && summary.count === 0)
    return (
      <GenUXEmptyState
        kind="empty"
        title={t('No reviews yet')}
        description={t('The first buyer review will appear here.')}
      />
    );
  const chosen = filter.tags ?? [];
  const filtered = !!filter.rating || !!filter.withPhotos || chosen.length > 0;
  const clear = () => onFilterChange({});
  return (
    <section className="genux-reviews" aria-label={t('Reviews')} aria-busy={loading}>
      <div className="genux-reviews-summary">
        <div className="genux-reviews-average">
          <strong>{format.format(summary.average)}</strong>
          <GenUXRate
            label={t('Reviews: {count}', { count: format.format(summary.count) })}
            value={summary.average}
            onChange={keep}
            allowHalf
            readOnly
          />
        </div>
        <ul role="list" aria-label={t('Filter by score')}>
          {scores.map(score => {
            const count = summary.distribution[score];
            return (
              <li key={score}>
                <button
                  type="button"
                  aria-pressed={filter.rating === score}
                  aria-label={t('Score {score}, reviews: {count}', {
                    score,
                    count: format.format(count),
                  })}
                  onClick={() =>
                    onFilterChange({ ...filter, rating: filter.rating === score ? null : score })
                  }
                >
                  <span>{score}</span>
                  <span aria-hidden="true" className="genux-reviews-bar">
                    <GenUXProgress
                      label={String(score)}
                      percent={summary.count ? (count / summary.count) * 100 : 0}
                      showInfo={false}
                    />
                  </span>
                  <span>{format.format(count)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="genux-reviews-tools">
        <div role="group" aria-label={t('Filter reviews')}>
          <GenUXCheckablePill
            checked={!!filter.withPhotos}
            onChange={withPhotos => onFilterChange({ ...filter, withPhotos })}
          >
            {t('With photos')}
          </GenUXCheckablePill>
          {tags.map(tag => (
            <GenUXCheckablePill
              key={tag.id}
              checked={chosen.includes(tag.id)}
              onChange={checked =>
                onFilterChange({
                  ...filter,
                  tags: checked ? [...chosen, tag.id] : chosen.filter(id => id !== tag.id),
                })
              }
            >
              {tag.label}
            </GenUXCheckablePill>
          ))}
          {filtered && (
            <GenUXButton size="sm" fill="text" text={t('Clear filters')} onClick={clear} />
          )}
        </div>
        <GenUXSelect<GenUXReviewSort>
          aria-label={t('Sort reviews')}
          value={sort}
          onChange={onSortChange}
          options={[
            { value: 'relevant', label: t('Most relevant') },
            { value: 'newest', label: t('Newest') },
            { value: 'highest', label: t('Highest score') },
            { value: 'lowest', label: t('Lowest score') },
          ]}
        />
      </div>
      {loading ? (
        <GenUXSkeleton avatar paragraph={{ rows: 3 }} />
      ) : reviews.length === 0 ? (
        <GenUXEmptyState
          kind="no-match"
          title={t('No review matches these filters')}
          actionLabel={t('Clear filters')}
          onAction={clear}
        />
      ) : (
        <ul className="genux-reviews-list" role="list">
          {reviews.map(review => (
            <li key={review.id}>
              <div className="genux-reviews-author">
                <GenUXAvatar name={review.author} decorative size="sm" />
                <span>
                  <strong>{review.author}</strong>
                  <span className="genux-reviews-muted">
                    {formatWhen(review.date, locale, { dateStyle: 'medium', timeZone: 'UTC' })}
                  </span>
                </span>
              </div>
              <p>
                <span className="genux-reviews-muted">
                  {t('Score: {score} of 5', { score: format.format(review.rating) })}
                </span>
              </p>
              <p>{review.text}</p>
              {!!review.photos?.length && (
                <GenUXImage.Gallery
                  label={t('Photos by {name}', { name: review.author })}
                  items={review.photos.map((photo, index) => ({
                    id: `${review.id}-${index}`,
                    ratio: 'square',
                    ...photo,
                  }))}
                />
              )}
              {review.reply && (
                <div className="genux-reviews-reply">
                  <strong>{t('Reply from {name}', { name: review.reply.author })}</strong>
                  <p>{review.reply.text}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {footer}
    </section>
  );
}
