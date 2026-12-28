import type { ComponentDoc } from './catalog';
export const reviewsComponent: ComponentDoc = {
  slug: 'reviews',
  title: 'Reviews',
  summary: 'Show the score summary and the buyer reviews of a product.',
  antdComponent: 'Composition: Rate, Progress, Avatar and Select',
  category: 'Content',
  sourceUrl: 'https://ant.design/components/rate/',
  whenToUse: [
    'Show measured buyer reviews on a product page.',
    'Filter, sort and page on the server; the component shows the page it receives.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Summary, filters and list',
      description: 'A score row, a pill or the order asks the host for another page.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXReviews from '../src/react/GenUXReviews';
import type { GenUXReview, GenUXReviewFilter, GenUXReviewSort } from '../src/react/GenUXReviews';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-rate.css';
import '../src/styles/genux-avatar.css';
import '../src/styles/genux-media.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-image.css';
import '../src/styles/genux-reviews.css';

const summary = { average: 4.4, count: 128, distribution: { 5: 82, 4: 27, 3: 11, 2: 5, 1: 3 } };
export default function Example() {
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
    <GenUXProvider appearance="docs">
      <GenUXReviews
        summary={summary}
        reviews={shown}
        filter={filter}
        sort={sort}
        onFilterChange={setFilter}
        onSortChange={setSort}
        tags={[{ id: 'delivery', label: t('Delivery') }]}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'states',
      title: 'Loading and no reviews',
      description: 'A product without reviews reads differently from a filter without a match.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXButton from '../src/react/GenUXButton';
import GenUXReviews from '../src/react/GenUXReviews';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-rate.css';
import '../src/styles/genux-avatar.css';
import '../src/styles/genux-media.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-image.css';
import '../src/styles/genux-reviews.css';

const none = { average: 0, count: 0, distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };
const ignore = () => {};
export default function Example() {
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'summary',
      type: '{ average; count; distribution }',
      defaultValue: 'Required',
      description: 'Average score, review count and the count of each score.',
    },
    {
      property: 'reviews',
      type: 'GenUXReview[]',
      defaultValue: 'Required',
      description: 'The page of reviews that already matches the filter and the order.',
    },
    {
      property: 'filter',
      type: '{ rating?; withPhotos?; tags? }',
      defaultValue: 'Required',
      description: 'The active filters.',
    },
    {
      property: 'sort',
      type: "'relevant' | 'newest' | 'highest' | 'lowest'",
      defaultValue: 'Required',
      description: 'The active order.',
    },
    {
      property: 'onFilterChange',
      type: '(filter) => void',
      defaultValue: 'Required',
      description: 'Reports the next filters.',
    },
    {
      property: 'onSortChange',
      type: '(sort) => void',
      defaultValue: 'Required',
      description: 'Reports the next order.',
    },
    {
      property: 'tags',
      type: '{ id: string; label: string }[]',
      defaultValue: '[]',
      description: 'Topics offered as filters.',
    },
    {
      property: 'loading',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Shows placeholders instead of the list.',
    },
    {
      property: 'footer',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Paging or a link to all reviews.',
    },
  ],
  accessibility: [
    'Each score row is a button that reads its score and count and tells whether it is on.',
  ],
  notes: [
    'Print a shortened name when the buyer asked for it; the component prints what it receives.',
  ],
};
