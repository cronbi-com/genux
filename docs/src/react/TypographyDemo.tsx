import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useId, useState } from 'react';
import { usePreviewContext } from './PreviewContext';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXTypography from './GenUXTypography';
import { useI18n } from './useI18n';

const { Title, Text, Paragraph, Link, Copyable, Editable } = GenUXTypography;

function TypographyExamples() {
  const { t } = useI18n();
  const [levelFilter, setLevelFilter] = useState<'all' | 1 | 2 | 3 | 4 | 5>('all');
  const [emphasis, setEmphasis] = useState<'strong' | 'italic' | 'underline' | 'plain'>('strong');
  const [lines, setLines] = useState<2 | 1 | 3 | 4>(2);
  const [actions, setActions] = useState<'enabled' | 'disabled'>('enabled');
  const destination = useId();
  // Only a standalone example owns the document outline. An embedded scale is a sample.
  const embedded = usePreviewContext() === null;
  const headings = [
    t('Your orders'),
    t('Order details'),
    t('Delivery address'),
    t('Contact details'),
    t('Phone number'),
  ];
  const [name, setName] = useState<string>();
  return (
    <>
      <ExampleSettings title="Typography">
        <ExampleChoice
          label="Heading level"
          value={levelFilter}
          onChange={setLevelFilter}
          options={[
            ['all', 'All levels'],
            [1, '1'],
            [2, '2'],
            [3, '3'],
            [4, '4'],
            [5, '5'],
          ]}
        />
        <ExampleChoice
          label="Delivery window style"
          value={emphasis}
          onChange={setEmphasis}
          options={[
            ['strong', 'Bold text'],
            ['italic', 'Italic text'],
            ['underline', 'Underlined text'],
            ['plain', 'Plain text'],
          ]}
        />
        <ExampleChoice
          label="Return instructions · lines"
          value={lines}
          onChange={setLines}
          options={[
            [2, '2'],
            [1, '1'],
            [3, '3'],
            [4, '4'],
          ]}
        />
        <ExampleChoice
          label="Copy and edit"
          value={actions}
          onChange={setActions}
          options={[
            ['enabled', 'Enabled'],
            ['disabled', 'Disabled'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="typography-headings" title={t('Heading levels')}>
        <div className="genux-typography-stack">
          {([1, 2, 3, 4, 5] as const).map((level, index) =>
            levelFilter !== 'all' && level !== levelFilter ? null : (
              <div key={level} className="genux-typography-sample">
                <span aria-hidden={!embedded}>H{level}</span>
                {embedded ? (
                  <span className="genux-typography" data-heading-sample={level}>
                    {headings[index]}
                  </span>
                ) : (
                  <Title level={level}>{headings[index]}</Title>
                )}
              </div>
            ),
          )}
          <Paragraph>{t('We will use this number only to arrange your delivery.')}</Paragraph>
        </div>
      </ExamplePreview>
      <ExamplePreview id="typography-text" title={t('Text styles and status')}>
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
      </ExamplePreview>
      <ExamplePreview id="typography-links" title={t('Links and destinations')}>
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
      </ExamplePreview>
      <ExamplePreview id="typography-overflow" title={t('Long text and file names')}>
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
      </ExamplePreview>
      <ExamplePreview id="typography-copy" title={t('Copy an order number')}>
        <div className="genux-typography-stack">
          <Copyable
            disabled={actions === 'disabled'}
            text="GX-2026-00482"
            label={t('Order number')}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="typography-edit" title={t('Edit a short label')}>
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
      </ExamplePreview>
    </>
  );
}
export default function TypographyDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <TypographyExamples />
    </GenUXProvider>
  );
}
