import type { ComponentDoc } from './catalog';
export const searchPreviewComponent: ComponentDoc = {
  slug: 'search-preview',
  title: 'Search preview',
  summary: 'Estimate how a page looks in search results.',
  antdComponent: 'Composition: Card, Segmented and Typography',
  category: 'Content',
  sourceUrl: 'https://ant.design/components/segmented/',
  whenToUse: [
    'Show it beside the title and description fields of a page.',
    'Treat the cut as an estimate; search engines change their limits.',
  ],
  examples: [
    {
      id: 'device',
      title: 'Desktop and phone',
      description: 'The phone width cuts the text earlier.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSearchPreview from '../src/react/GenUXSearchPreview';
import type { GenUXSearchDevice } from '../src/react/GenUXSearchPreview';
import '../src/styles/genux-card.css';
import '../src/styles/genux-typography.css';
import '../src/styles/genux-search-result.css';

export default function Example() {
  const { t } = useI18n();
  const [device, setDevice] = useState<GenUXSearchDevice>('desktop');
  return (
    <GenUXProvider appearance="docs">
      <GenUXSearchPreview
        device={device}
        onDeviceChange={setDevice}
        url="https://shop.example/kitchen/steel-water-bottle"
        title={t('Steel water bottle, 750 ml, keeps drinks cold for 24 hours at home and outdoors')}
        description={t(
          'Double-walled steel bottle with a leak-proof lid. Choose from six colors, order single pieces or cartons, and see the delivery date for your address before you pay.',
        )}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'missing',
      title: 'Missing fields',
      description: 'An empty field says what to add.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSearchPreview from '../src/react/GenUXSearchPreview';
import '../src/styles/genux-card.css';
import '../src/styles/genux-typography.css';
import '../src/styles/genux-search-result.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXSearchPreview url="shop.example" />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'title',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Page title. Cut near 60 characters.',
    },
    {
      property: 'description',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Page description. Cut near 158 characters, or 120 on a phone.',
    },
    {
      property: 'url',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Page address. Printed as text, never as a link.',
    },
    {
      property: 'device',
      type: "'desktop' | 'mobile'",
      defaultValue: 'desktop',
      description: 'Width of the preview.',
    },
    {
      property: 'onDeviceChange',
      type: '(device) => void',
      defaultValue: 'undefined',
      description: 'Shows the width switch.',
    },
  ],
  accessibility: ['The preview is plain text, so nothing in it takes keyboard focus.'],
  notes: ['The limits live in one file, docs/src/data/search-preview.ts.'],
};
