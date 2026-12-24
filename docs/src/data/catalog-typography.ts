import type { ComponentDoc } from './catalog';

export const typographyComponent: ComponentDoc = {
  slug: 'typography',
  title: 'Typography',
  summary:
    'Choose a heading, format a line of text or keep long content readable in a narrow space.',
  antdComponent: 'Typography',
  category: 'Content',
  sourceUrl: 'https://ant.design/components/typography/',
  whenToUse: [
    'Use headings to describe the structure of a page. Choose the level by its place in the outline.',
    'Keep short labels inline. Use paragraphs for longer descriptions and links for navigation.',
    'Offer expansion when a file name or description needs to fit a small space.',
  ],
  examples: [
    {
      id: 'headings',
      title: 'Heading levels',
      description: 'Follow a single order from the page heading down to a contact field.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import Type from '../src/react/GenUXTypography';
import '../src/styles/genux-typography.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <Type.Title level={2}>Order details</Type.Title>
    <Type.Title level={3}>Delivery address</Type.Title>
    <Type.Paragraph>Ring the bell at the main entrance.</Type.Paragraph>
  </GenUXProvider>;
}`,
    },
    {
      id: 'text',
      title: 'Text styles and status',
      description: 'Combine a clear label with a status, a code or a keyboard hint.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import Type from '../src/react/GenUXTypography';
import '../src/styles/genux-typography.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <Type.Text strong>Delivery window</Type.Text>
    <Type.Text type="success">Payment received</Type.Text>
    <Type.Text code>GX-402</Type.Text>
    <Type.Text keyboard>Enter</Type.Text>
  </GenUXProvider>;
}`,
    },
    {
      id: 'links',
      title: 'Links and destinations',
      description: 'Use a real destination for navigation and state when a link opens a new tab.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import Type from '../src/react/GenUXTypography';
import '../src/styles/genux-typography.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <Type.Link href="https://ant.design/components/typography/" target="_blank">Reference (new tab)</Type.Link>
    <Type.Link href="#tracking" disabled>Tracking unavailable</Type.Link>
  </GenUXProvider>;
}`,
    },
    {
      id: 'overflow',
      title: 'Long text and file names',
      description:
        'Keep a file extension visible and let readers expand a paragraph without leaving the page.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import Type from '../src/react/GenUXTypography';
import '../src/styles/genux-typography.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <div style={{maxWidth: 280}}>
      <Type.Paragraph ellipsis={{rows:1, suffix:'.pdf'}}>Order-GX-402-delivery-address-and-payment-confirmation.pdf</Type.Paragraph>
      <Type.Paragraph ellipsis={{rows:2}}>Keep your order number and the original packaging. Select the items you want to return and choose a collection date.</Type.Paragraph>
    </div>
  </GenUXProvider>;
}`,
    },
    {
      id: 'copy',
      title: 'Copy an order number',
      description: 'If clipboard access is blocked, the complete order number stays selectable.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import Type from '../src/react/GenUXTypography';
import '../src/styles/genux-typography.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <Type.Copyable text="GX-2026-00482" label="Order number" />
  </GenUXProvider>;
}`,
    },
    {
      id: 'edit',
      title: 'Edit a short label',
      description: 'Change the address label, save it or undo the edit with Escape.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import Type from '../src/react/GenUXTypography';
import '../src/styles/genux-typography.css';

export default function Example() {
  const [name, setName] = useState('Home address');
  return <GenUXProvider appearance="docs">
    <Type.Editable label="Address label" value={name} onChange={setName} maxLength={40} />
  </GenUXProvider>;
}`,
    },
  ],
  apiDescription:
    'GenUXTypography groups four text elements and two independent actions. Place actions beside the text they affect.',
  api: [
    {
      property: 'Title.level',
      type: '1 | 2 | 3 | 4 | 5',
      defaultValue: 'Required',
      description: 'Selects a semantic heading from h1 to h5.',
    },
    {
      property: 'Text.type',
      type: "'secondary' | 'success' | 'warning' | 'danger'",
      defaultValue: 'undefined',
      description: 'Applies the current theme’s secondary or status color.',
    },
    {
      property: 'Text.strong / italic / underline / delete / mark / code / keyboard / disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Emphasis, formatting, inline code, keyboard hints and inactive text.',
    },
    {
      property: 'Link.href / target / rel',
      type: 'string',
      defaultValue: 'href required',
      description:
        'Uses a native anchor. A new tab gets noopener noreferrer unless rel is specified.',
    },
    {
      property: 'Link.disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Removes the destination and prevents activation.',
    },
    {
      property: 'Paragraph.children',
      type: 'ReactNode | string',
      defaultValue: 'Required',
      description: 'Renders a paragraph. Pass plain text when limiting rows.',
    },
    {
      property: 'Paragraph.ellipsis',
      type: '{ rows: number, suffix?: string }',
      defaultValue: 'undefined',
      description:
        'Limits visible lines and offers expansion on overflow. A matching suffix stays visible on one line.',
    },
    {
      property: 'ellipsis.expanded / defaultExpanded',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Controls the open state or sets its initial value.',
    },
    {
      property: 'ellipsis.onExpand / onEllipsis',
      type: '(value: boolean) => void',
      defaultValue: 'undefined',
      description: 'Reports the requested open state or whether content is currently shortened.',
    },
    {
      property: 'Copyable.label / text',
      type: 'string',
      defaultValue: 'Required',
      description: 'Names the value and copies the full string as plain text.',
    },
    {
      property: 'Copyable.onCopy',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Runs only when the clipboard write succeeds.',
    },
    {
      property: 'Editable.label / value',
      type: 'string',
      defaultValue: 'Required',
      description: 'Accessible field label and the current short value.',
    },
    {
      property: 'Editable.onChange',
      type: '(value: string) => void',
      defaultValue: 'Required',
      description: 'Receives a changed, trimmed, non-empty value.',
    },
    {
      property: 'Editable.maxLength / onCancel',
      type: 'number / () => void',
      defaultValue: 'undefined',
      description: 'Limits input length and reports cancellation.',
    },
    {
      property: 'Copyable.disabled / Editable.disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Keeps the value visible and disables its action.',
    },
  ],
  accessibility: [
    'Give links a meaningful destination. A disabled link has no target or keyboard action.',
    'Describe each status in words. Keep code and key names at least 14 CSS pixels tall in documentation.',
    'Use the disclosure button to read the full text. Copy results are announced without moving focus.',
  ],
  notes: [
    'For a sixth heading level use a native h6. Ant Design Title accepts levels one through five.',
    'The editor only changes the example on this page. Leaving the editor confirms the value. Empty labels keep the previous value.',
    'Import GenUXTypography and GenUXProvider from genux and load genux/styles.css once in your application.',
  ],
};
