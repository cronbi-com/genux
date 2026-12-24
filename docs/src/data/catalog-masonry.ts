import type { ComponentDoc } from './catalog';
export const masonryComponent: ComponentDoc = {
  slug: 'masonry',
  title: 'Masonry',
  summary: 'Place cards of different heights in columns while keeping their reading order.',
  antdComponent: 'Masonry pattern · measured columns',
  category: 'Layout',
  sourceUrl: 'https://ant.design/components/masonry/',
  whenToUse: [
    'Use for independent notes, photos and collections.',
    'Choose a table when people need to compare aligned rows.',
  ],
  examples: [
    {
      id: 'board',
      title: 'Travel board',
      description: 'Each card goes into the shortest available column.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXMasonry from '../src/react/GenUXMasonry';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-masonry.css';

export default function Example({
  gutter = 16,
  columns = 3,
  minimum = 224,
}: {
  gutter?: 16 | 8 | 24 | 32;
  columns?: 3 | 1 | 2 | 4;
  minimum?: 224 | 160 | 280 | 320;
} = {}) {
  const { t } = useI18n();
  const cards = [
    {
      key: 'coast',
      children: (
        <article>
          <img alt="" src="/selection/coast.svg" />
          <strong>{t('Coastal walk')}</strong>
          <span>{t('Take the ferry to Kadıköy and follow the shoreline to Moda.')}</span>
        </article>
      ),
    },
    {
      key: 'ticket',
      children: (
        <article>
          <strong>{t('Ferry tickets')}</strong>
          <span>{t('Two adults · 09:30')}</span>
        </article>
      ),
    },
    {
      key: 'forest',
      children: (
        <article>
          <img alt="" src="/selection/forest.svg" />
          <strong>{t('Forest trail')}</strong>
        </article>
      ),
    },
    {
      key: 'packing',
      children: (
        <article>
          <strong>{t('Packing list')}</strong>
          <span>
            {t(
              'Pack a light jacket and a refillable bottle. Keep a rain cover in the outer pocket.',
            )}
          </span>
        </article>
      ),
    },
    {
      key: 'city',
      children: (
        <article>
          <img alt="" src="/selection/city.svg" />
          <strong>{t('City guide')}</strong>
          <span>{t('Bookshops, markets and cafés along the route.')}</span>
        </article>
      ),
    },
    {
      key: 'return',
      children: (
        <article>
          <strong>{t('Return ferry')}</strong>
          <span>{t('Meet at the pier at 18:00.')}</span>
        </article>
      ),
    },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-masonry-example">
        <GenUXMasonry
          label={t('Travel board')}
          items={cards}
          columns={columns}
          minColumnWidth={minimum}
          gutter={gutter}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'resize',
      title: 'Changing card height',
      description: 'Reveal a longer route to move the cards below.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXMasonry from '../src/react/GenUXMasonry';
import GenUXButton from '../src/react/GenUXButton';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-masonry.css';

export default function Example({ gutter = 16 }: { gutter?: 16 | 8 | 24 | 32 } = {}) {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const cards = [
    {
      key: 'coast',
      children: (
        <article>
          <img alt="" src="/selection/coast.svg" />
          <strong>{t('Coastal walk')}</strong>
          <span>{t('Take the ferry to Kadıköy and follow the shoreline to Moda.')}</span>
        </article>
      ),
    },
    {
      key: 'ticket',
      children: (
        <article>
          <strong>{t('Ferry tickets')}</strong>
          <span>{t('Two adults · 09:30')}</span>
        </article>
      ),
    },
    {
      key: 'forest',
      children: (
        <article>
          <img alt="" src="/selection/forest.svg" />
          <strong>{t('Forest trail')}</strong>
        </article>
      ),
    },
    {
      key: 'packing',
      children: (
        <article>
          <strong>{t('Packing list')}</strong>
          <span>
            {t(
              'Pack a light jacket and a refillable bottle. Keep a rain cover in the outer pocket.',
            )}
          </span>
        </article>
      ),
    },
    {
      key: 'city',
      children: (
        <article>
          <img alt="" src="/selection/city.svg" />
          <strong>{t('City guide')}</strong>
          <span>{t('Bookshops, markets and cafés along the route.')}</span>
        </article>
      ),
    },
    {
      key: 'return',
      children: (
        <article>
          <strong>{t('Return ferry')}</strong>
          <span>{t('Meet at the pier at 18:00.')}</span>
        </article>
      ),
    },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-masonry-example">
        <GenUXButton
          size="sm"
          fill="outline"
          text={t(expanded ? 'Hide route' : 'Show route')}
          onClick={() => setExpanded(!expanded)}
        />
        <GenUXMasonry
          label={t('Route notes')}
          columns={2}
          gutter={gutter}
          items={[
            {
              key: 'route',
              children: (
                <article>
                  <strong>{t('Walking route')}</strong>
                  {expanded && (
                    <span>
                      {t(
                        'Start at the pier. Turn left at the bookshop and follow the signs to the park. Allow an extra half hour for the market on the way back.',
                      )}
                    </span>
                  )}
                </article>
              ),
            },
            ...cards.slice(1, 4),
          ]}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'collection',
      title: 'Add and remove cards',
      description: 'Switch between two cards and the whole collection.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXMasonry from '../src/react/GenUXMasonry';
import GenUXButton from '../src/react/GenUXButton';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-masonry.css';

export default function Example({ gutter = 16 }: { gutter?: 16 | 8 | 24 | 32 } = {}) {
  const { t } = useI18n();
  const [count, setCount] = useState(2);
  const cards = [
    {
      key: 'coast',
      children: (
        <article>
          <img alt="" src="/selection/coast.svg" />
          <strong>{t('Coastal walk')}</strong>
          <span>{t('Take the ferry to Kadıköy and follow the shoreline to Moda.')}</span>
        </article>
      ),
    },
    {
      key: 'ticket',
      children: (
        <article>
          <strong>{t('Ferry tickets')}</strong>
          <span>{t('Two adults · 09:30')}</span>
        </article>
      ),
    },
    {
      key: 'forest',
      children: (
        <article>
          <img alt="" src="/selection/forest.svg" />
          <strong>{t('Forest trail')}</strong>
        </article>
      ),
    },
    {
      key: 'packing',
      children: (
        <article>
          <strong>{t('Packing list')}</strong>
          <span>
            {t(
              'Pack a light jacket and a refillable bottle. Keep a rain cover in the outer pocket.',
            )}
          </span>
        </article>
      ),
    },
    {
      key: 'city',
      children: (
        <article>
          <img alt="" src="/selection/city.svg" />
          <strong>{t('City guide')}</strong>
          <span>{t('Bookshops, markets and cafés along the route.')}</span>
        </article>
      ),
    },
    {
      key: 'return',
      children: (
        <article>
          <strong>{t('Return ferry')}</strong>
          <span>{t('Meet at the pier at 18:00.')}</span>
        </article>
      ),
    },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-masonry-example">
        <GenUXButton
          size="sm"
          fill="outline"
          text={t(count === 2 ? 'Show all cards' : 'Show two cards')}
          onClick={() => setCount(count === 2 ? cards.length : 2)}
        />
        <GenUXMasonry label={t('Saved places')} items={cards.slice(0, count)} gutter={12} />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'items',
      type: 'readonly GenUXMasonryItem[]',
      defaultValue: 'Required',
      description: 'Pass a stable key and children for each card.',
    },
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description: 'Accessible name of the collection.',
    },
    {
      property: 'columns',
      type: '1 | 2 | 3 | 4',
      defaultValue: '3',
      description: 'Maximum number of columns.',
    },
    {
      property: 'minColumnWidth',
      type: 'number',
      defaultValue: '224',
      description: 'Preferred minimum width of a column in CSS pixels.',
    },
    {
      property: 'gutter',
      type: 'number',
      defaultValue: '16',
      description: 'Horizontal and vertical space between cards in CSS pixels.',
    },
    {
      property: 'emptyText',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Message shown when there are no cards.',
    },
  ],
  accessibility: ['Cards keep their source order for keyboard and screen reader navigation.'],
  notes: [
    'The container and each card are measured locally. A single column is available before measurement.',
  ],
};
