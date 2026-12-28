import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXReviews from './GenUXReviews';
import GenUXFlex from './GenUXFlex';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import type { GenUXReview, GenUXReviewFilter, GenUXReviewSort } from './GenUXReviews';
import ExamplePreview from './ExamplePreview';
const summary = { average: 4.4, count: 128, distribution: { 5: 82, 4: 27, 3: 11, 2: 5, 1: 3 } };
const none = { average: 0, count: 0, distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };
const ignore = () => {};

function BasicExample() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<GenUXReviewFilter>({});
  const [sort, setSort] = useState<GenUXReviewSort>('relevant');
  const reviews: GenUXReview[] = [
    {
      id: 'a',
      author: 'M. K.',
      date: '2027-03-04',
      rating: 5,
      text: t('The color matches the photos and the box arrived undamaged.'),
      photos: [{ src: '/selection/forest.svg', alt: t('The product on a table') }],
      reply: { author: t('Example store'), text: t('Thank you for sharing your photo.') },
    },
    {
      id: 'b',
      author: 'S. D.',
      date: '2027-02-18',
      rating: 3,
      text: t('Good quality, but the delivery took nine days.'),
    },
  ];
  const shown = reviews
    .filter(
      review =>
        (!filter.rating || review.rating === filter.rating) &&
        (!filter.withPhotos || review.photos) &&
        (!filter.tags?.length || review.id === 'b'),
    )
    .sort((a, b) =>
      sort === 'lowest' ? a.rating - b.rating : sort === 'highest' ? b.rating - a.rating : 0,
    );
  return (
    <GenUXReviews
      summary={summary}
      reviews={shown}
      filter={filter}
      sort={sort}
      onFilterChange={setFilter}
      onSortChange={setSort}
      tags={[{ id: 'delivery', label: t('Delivery') }]}
    />
  );
}

function StatesExample() {
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <div>
        <GenUXButton
          size="sm"
          fill="outline"
          text={loading ? t('Finish loading') : t('Load again')}
          onClick={() => setLoading(!loading)}
        />
      </div>
      <GenUXReviews
        loading={loading}
        summary={none}
        reviews={[]}
        filter={{}}
        sort="newest"
        onFilterChange={ignore}
        onSortChange={ignore}
      />
    </GenUXFlex>
  );
}

export default function ReviewsDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="reviews-basic" title={t('Summary, filters and list')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="reviews-states" title={t('Loading and no reviews')}>
        <StatesExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
