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
import GenUXTypography from '../src/react/GenUXTypography';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-typography.css';
const { Title, Paragraph } = GenUXTypography;
export default function Example({
  levelFilter = 'all',
}: { levelFilter?: 'all' | 1 | 2 | 3 | 4 | 5 } = {}) {
  const { t } = useI18n();
  const headings = [
    t('Your orders'),
    t('Order details'),
    t('Delivery address'),
    t('Contact details'),
    t('Phone number'),
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-typography-stack">
        {([1, 2, 3, 4, 5] as const).map((level, index) =>
          levelFilter !== 'all' && level !== levelFilter ? null : (
            <div key={level} className="genux-typography-sample">
              <span aria-hidden="true">H{level}</span>
              <Title level={level}>{headings[index]}</Title>
            </div>
          ),
        )}
        <Paragraph>{t('We will use this number only to arrange your delivery.')}</Paragraph>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'text',
      title: 'Text styles and status',
      description: 'Combine a clear label with a status, a code or a keyboard hint.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTypography from '../src/react/GenUXTypography';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-typography.css';
const { Text, Paragraph } = GenUXTypography;
export default function Example({
  emphasis = 'strong',
}: { emphasis?: 'strong' | 'italic' | 'underline' | 'plain' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-typography-stack">
        <Paragraph>
          <Text
            strong={emphasis === 'strong'}
            italic={emphasis === 'italic'}
            underline={emphasis === 'underline'}
          >
            {t('Delivery window')}
          </Text>{' '}
          · <Text>{t('Monday, 09:00–12:00')}</Text>
        </Paragraph>
        <div className="genux-typography-row">
          <Text type="secondary">{t('Previous price')}</Text>
          <Text delete>₺1.200</Text>
          <Text mark>₺960</Text>
          <Text italic>{t('Tax included')}</Text>
        </div>
        <div className="genux-typography-row">
          <Text type="success">{t('Payment received')}</Text>
          <Text type="warning">{t('Low stock')}</Text>
          <Text type="danger">{t('Delivery failed')}</Text>
        </div>
        <div className="genux-typography-row">
          <Text underline>{t('Reference')}</Text>
          <Text code>GX-402</Text>
          <Text keyboard>Enter</Text>
          <Text disabled>{t('Expired code')}</Text>
        </div>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'links',
      title: 'Links and destinations',
      description: 'Use a real destination for navigation and state when a link opens a new tab.',
      code: `import { useId } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTypography from '../src/react/GenUXTypography';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-typography.css';
const { Paragraph, Link } = GenUXTypography;
export default function Example() {
  const { t } = useI18n();
  const destination = useId();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-typography-stack">
        <div>
          <Link href={'#' + destination}>{t('Read the delivery note')}</Link>
        </div>
        <div>
          <Link href="https://ant.design/components/typography/" target="_blank">
            {t('Ant Design reference (new tab)')}
          </Link>
        </div>
        <div>
          <Link href={'#' + destination} disabled>
            {t('Tracking unavailable')}
          </Link>
        </div>
        <Paragraph id={destination} tabIndex={-1}>
          {t('Delivery note: ring the bell at the main entrance.')}
        </Paragraph>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'overflow',
      title: 'Long text and file names',
      description:
        'Keep a file extension visible and let readers expand a paragraph without leaving the page.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTypography from '../src/react/GenUXTypography';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-typography.css';
const { Paragraph } = GenUXTypography;
export default function Example({ lines = 2 }: { lines?: 2 | 1 | 3 | 4 } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-typography-stack">
        <Paragraph ellipsis={{ rows: 1, suffix: '.pdf' }}>
          {t('Order-GX-402-delivery-address-and-payment-confirmation.pdf')}
        </Paragraph>
        <Paragraph ellipsis={{ rows: lines }}>
          {t(
            'Keep your order number and the original packaging. Open the order details, select the items you want to return and choose a collection date. You can follow each step from the same screen.',
          )}
        </Paragraph>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'copy',
      title: 'Copy an order number',
      description: 'If clipboard access is blocked, the complete order number stays selectable.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTypography from '../src/react/GenUXTypography';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-typography.css';
const { Copyable } = GenUXTypography;
export default function Example({
  actions = 'enabled',
}: { actions?: 'enabled' | 'disabled' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-typography-stack">
        <Copyable
          disabled={actions === 'disabled'}
          text="GX-2026-00482"
          label={t('Order number')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'edit',
      title: 'Edit a short label',
      description: 'Change the address label, save it or undo the edit with Escape.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTypography from '../src/react/GenUXTypography';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-typography.css';
const { Text, Editable } = GenUXTypography;
export default function Example({
  actions = 'enabled',
}: { actions?: 'enabled' | 'disabled' } = {}) {
  const { t } = useI18n();
  const [name, setName] = useState<string>();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-typography-stack">
        <Editable
          disabled={actions === 'disabled'}
          label={t('Address label')}
          value={name ?? t('Home address')}
          onChange={setName}
          maxLength={40}
        />
        <Text type="secondary">
          {t(
            'Enter or leaving the editor saves the label here. Escape cancels. Nothing is sent.',
          )}
        </Text>
      </div>
    </GenUXProvider>
  );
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
