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
import '../src/styles/genux-masonry.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXMasonry label="Travel board" items={[
      { key: 'walk', children: <article>Coastal walk</article> },
      { key: 'boat', children: <article>Ferry tickets</article> },
      { key: 'guide', children: <article>City guide</article> }
    ]} />
  </GenUXProvider>;
}`,
    },
    {
      id: 'resize',
      title: 'Changing card height',
      description: 'Reveal a longer route to move the cards below.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXMasonry from '../src/react/GenUXMasonry';
import '../src/styles/genux-masonry.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXMasonry label="Travel board" columns={2} items={[
      { key: 'walk', children: <article>Coastal walk<p>Start at the ferry terminal and follow the shore.</p></article> },
      { key: 'boat', children: <article>Ferry tickets</article> },
      { key: 'guide', children: <article>City guide</article> }
    ]} />
  </GenUXProvider>;
}`,
    },
    {
      id: 'collection',
      title: 'Add and remove cards',
      description: 'Switch between two cards and the whole collection.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXMasonry from '../src/react/GenUXMasonry';
import '../src/styles/genux-masonry.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXMasonry label="Travel board" gutter={12} items={[
      { key: 'walk', children: <article>Coastal walk</article> },
      { key: 'boat', children: <article>Ferry tickets</article> },
      { key: 'guide', children: <article>City guide</article> }
    ]} />
  </GenUXProvider>;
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
