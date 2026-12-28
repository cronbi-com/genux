import type { ComponentDoc } from './catalog';
export const sharePreviewComponent: ComponentDoc = {
  slug: 'share-preview',
  title: 'Share preview',
  summary: 'Show the card people see when a page is shared.',
  antdComponent: 'Composition: Card and Image',
  category: 'Content',
  sourceUrl: 'https://ant.design/components/card/',
  whenToUse: [
    'Check the cover, title and description before a page goes out.',
    'Use a cover of 1200 by 630 pixels to fill the frame.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Cover, title and domain',
      description: 'The cover keeps its 1.91:1 frame on every width.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSharePreview from '../src/react/GenUXSharePreview';
import '../src/styles/genux-card.css';
import '../src/styles/genux-media.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-image.css';
import '../src/styles/genux-share-card.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXSharePreview
        image="/selection/city.svg"
        url="https://shop.example/spring"
        title={t('Spring collection')}
        description={t('New arrivals for home and office.')}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'missing',
      title: 'Missing cover and address',
      description: 'The frame stays and the text says what is missing.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSharePreview from '../src/react/GenUXSharePreview';
import '../src/styles/genux-card.css';
import '../src/styles/genux-media.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-image.css';
import '../src/styles/genux-share-card.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXSharePreview url="not an address" />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    { property: 'title', type: 'string', defaultValue: 'undefined', description: 'Share title.' },
    {
      property: 'description',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Share description.',
    },
    {
      property: 'image',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Cover address. An empty or broken one keeps the frame.',
    },
    {
      property: 'url',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Page address. Only its host name is printed.',
    },
  ],
  accessibility: ['The cover has a text name and the card has a heading.'],
  notes: ['A network may keep an older copy of a card. Its own debugging tool refreshes it.'],
};
