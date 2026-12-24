import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState } from 'react';
import GenUXProvider from './GenUXProvider';
import GenUXMasonry from './GenUXMasonry';
import GenUXButton from './GenUXButton';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function MasonryDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [gutter, setGutter] = useState<16 | 8 | 24 | 32>(16);
  const [columns, setColumns] = useState<3 | 1 | 2 | 4>(3);
  const [minimum, setMinimum] = useState<224 | 160 | 280 | 320>(224);
  const [expanded, setExpanded] = useState(false);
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
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Masonry">
        <ExampleChoice
          label="Card spacing (px)"
          value={gutter}
          onChange={setGutter}
          options={[
            [16, '16'],
            [8, '8'],
            [24, '24'],
            [32, '32'],
          ]}
        />
        <ExampleChoice
          label="Board column limit"
          value={columns}
          onChange={setColumns}
          options={[
            [3, '3'],
            [1, '1'],
            [2, '2'],
            [4, '4'],
          ]}
        />
        <ExampleChoice
          label="Minimum column width (px)"
          value={minimum}
          onChange={setMinimum}
          options={[
            [224, '224'],
            [160, '160'],
            [280, '280'],
            [320, '320'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="masonry-board" title={t('Travel board')}>
        <div className="genux-masonry-example">
          <GenUXMasonry
            label={t('Travel board')}
            items={cards}
            columns={columns}
            minColumnWidth={minimum}
            gutter={gutter}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="masonry-resize" title={t('Changing card height')}>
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
      </ExamplePreview>
      <ExamplePreview id="masonry-collection" title={t('Add and remove cards')}>
        <div className="genux-masonry-example">
          <GenUXButton
            size="sm"
            fill="outline"
            text={t(count === 2 ? 'Show all cards' : 'Show two cards')}
            onClick={() => setCount(count === 2 ? cards.length : 2)}
          />
          <GenUXMasonry label={t('Saved places')} items={cards.slice(0, count)} gutter={12} />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
