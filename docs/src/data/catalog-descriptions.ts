import type { ComponentDoc } from './catalog';
export const descriptionsComponent: ComponentDoc = {
  slug: 'descriptions',
  title: 'Descriptions',
  summary: 'Pair labels with values so people can scan a single order, delivery or product record.',
  antdComponent: 'Descriptions',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/descriptions/',
  whenToUse: [
    'Use a record for one item. Use a table to compare many items.',
    'Keep units with their values and give long addresses a full row.',
  ],
  examples: [
    {
      id: 'order',
      title: 'Order summary',
      description: 'The delivery address fills the rest of its row.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXDescriptions from '../src/react/GenUXDescriptions';
import '../src/styles/genux-descriptions.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXDescriptions title="Order summary" items={[
      { key: 'id', label: 'Order number', children: 'GX-2026-00482' },
      { key: 'address', label: 'Delivery address', children: 'Moda, Kadıköy · İstanbul', span: 'filled' }
    ]} />
  </GenUXProvider>;
}`,
    },
    {
      id: 'product',
      title: 'Product specifications',
      description: 'Try a two-column record with labels above the values.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXDescriptions from '../src/react/GenUXDescriptions';
import '../src/styles/genux-descriptions.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXDescriptions bordered layout="vertical" column={2} items={[
      { key: 'capacity', label: 'Capacity', children: '24 L' },
      { key: 'weight', label: 'Weight', children: '780 g' }
    ]} />
  </GenUXProvider>;
}`,
    },
    {
      id: 'delivery',
      title: 'Missing and long values',
      description: 'Add or remove a delivery note without hiding a zero shipping fee.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXDescriptions from '../src/react/GenUXDescriptions';
import '../src/styles/genux-descriptions.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXDescriptions column={1} size="small" items={[
      { key: 'shipping', label: 'Shipping fee', children: 0 },
      { key: 'note', label: 'Delivery instructions', children: null }
    ]} />
  </GenUXProvider>;
}`,
    },
  ],
  api: [
    {
      property: 'items',
      type: 'readonly GenUXDescriptionItem[]',
      defaultValue: 'Required',
      description: 'Provide a unique key, a label and children for each field.',
    },
    {
      property: 'items[].span',
      type: "1 | 2 | 3 | 'filled'",
      defaultValue: '1',
      description: 'Span multiple columns or fill the rest of a row.',
    },
    {
      property: 'title / extra',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Heading and optional action above the record.',
    },
    {
      property: 'column',
      type: '1 | 2 | 3',
      defaultValue: '3',
      description: 'Maximum number of fields per row.',
    },
    {
      property: 'layout',
      type: "'vertical' | 'horizontal'",
      defaultValue: 'horizontal',
      description: 'Below 480 CSS pixels the layout switches to vertical.',
    },
    {
      property: 'bordered / colon',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Separate cells with borders or add punctuation to horizontal labels.',
    },
    {
      property: 'size',
      type: "'small' | 'middle' | 'default'",
      defaultValue: 'middle',
      description: 'Adjusts cell spacing without shrinking readable text.',
    },
    {
      property: 'emptyText',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Replaces the localized explanation for a missing value or an empty record.',
    },
  ],
  accessibility: [
    'Keep labels visible. Small containers stack each value below its label.',
    'A missing value has a text explanation. A measured zero stays visible.',
  ],
  notes: [
    'Columns follow the available space inside the component. At 600 and 960 CSS pixels a second and third column can fit.',
  ],
};
