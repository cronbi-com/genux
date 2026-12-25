import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { InputNumber, Select } from 'antd';
import ExamplePreview from './ExamplePreview';
import GenUXAnchor, { type GenUXAnchorProps } from './GenUXAnchor';
import GenUXBadge from './GenUXBadge';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import { TweakerSettings } from './GenUXTweaker';
import { useI18n } from './useI18n';

type Topic = { id: string; title: string; text: string; more?: string; topics?: Topic[] };

/** Example shell: the page prose, then one preview supplied by the call site. */
function Section({
  id,
  eyebrow,
  title,
  text,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="genux-anchor-demo-section" aria-labelledby={`${id}-title`}>
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

/** The document a link list belongs to; ids are the link targets. */
function Topics({ topics }: { topics: Topic[] }) {
  return topics.map(topic => (
    <section key={topic.id} id={topic.id} className="genux-anchor-demo-topic">
      <h5>{topic.title}</h5>
      <p>{topic.text}</p>
      {topic.more && <p>{topic.more}</p>}
      {topic.topics?.map(child => (
        <section key={child.id} id={child.id} className="genux-anchor-demo-topic">
          <h6>{child.title}</h6>
          <p>{child.text}</p>
        </section>
      ))}
    </section>
  ));
}
const toItems = (topics: Topic[]): GenUXAnchorProps['items'] =>
  topics.map(({ id, title, topics: nested }) => ({
    key: id,
    href: `#${id}`,
    title,
    children: nested && toItems(nested),
  }));

function AnchorExamples() {
  const { t } = useI18n();
  const id = useId();
  const guide = useRef<HTMLDivElement>(null);
  const product = useRef<HTMLDivElement>(null);
  const terms = useRef<HTMLDivElement>(null);
  const [orientation, setOrientation] = useState<'vertical' | 'horizontal'>('vertical');
  const [space, setSpace] = useState(24);
  const [reading, setReading] = useState('');
  const [ordered, setOrdered] = useState(false);
  const [roomy, setRoomy] = useState(true);

  // A side list needs room beside the text; without it the same links become a pinned row.
  useEffect(() => {
    const area = terms.current;
    if (!area || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => setRoomy(area.clientWidth >= 560));
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  const handbook: Topic[] = [
    {
      id: 'anchor-handbook-week',
      title: t('Your first week'),
      text: t(
        'Meet your team, set up your accounts and read this guide. Nothing else is planned for day one.',
      ),
      topics: [
        {
          id: 'anchor-handbook-accounts',
          title: t('Accounts and access'),
          text: t(
            'Your team lead requests access before you start. The payroll system needs a second approval.',
          ),
        },
        {
          id: 'anchor-handbook-buddy',
          title: t('Your buddy'),
          text: t('One colleague answers everyday questions during your first month.'),
        },
      ],
    },
    {
      id: 'anchor-handbook-hours',
      title: t('Working hours'),
      text: t(
        'Start any time between 07:30 and 10:00. Team meetings take place between 10:00 and 15:00.',
      ),
      topics: [
        {
          id: 'anchor-handbook-leave',
          title: t('Time off'),
          text: t('Share planned leave two weeks ahead so the team can arrange cover.'),
        },
      ],
    },
    {
      id: 'anchor-handbook-tools',
      title: t('Tools we use'),
      text: t(
        'Files live in the shared folder, decisions on the project page and quick questions in chat.',
      ),
    },
    {
      id: 'anchor-handbook-help',
      title: t('Getting help'),
      text: t('Ask the people team about contracts and leave, and support about devices.'),
    },
  ];
  const titles = new Map(
    handbook.flatMap(topic => [topic, ...(topic.topics ?? [])]).map(item => [item.id, item.title]),
  );
  const current = titles.get(reading.slice(1));
  const desk: Topic[] = [
    {
      id: 'anchor-desk-overview',
      title: t('Overview'),
      text: t('A height-adjustable desk with four saved positions and a quiet motor.'),
      more: t('It suits one screen or two and is easy to move between rooms.'),
    },
    {
      id: 'anchor-desk-size',
      title: t('Dimensions'),
      text: t('160 × 80 cm. The top moves between 62 and 127 cm. Leave 5 cm free behind it.'),
      more: t('The desk weighs 48 kg. Two people should carry and assemble it.'),
    },
    {
      id: 'anchor-desk-materials',
      title: t('Materials'),
      text: t('Oak veneer top with a matt finish and a powder-coated steel frame.'),
      more: t('Every top has its own grain, so two desks never look exactly alike.'),
    },
    {
      id: 'anchor-desk-delivery',
      title: t('Delivery'),
      text: t('Two parcels, delivered to the room you choose. Packaging is taken back.'),
      more: t('You choose the day when you order. We call an hour before we arrive.'),
    },
    {
      id: 'anchor-desk-care',
      title: t('Care'),
      text: t('Wipe with a damp cloth. Tighten the frame screws once a year.'),
      more: t('Use a mat under hot cups and dry spilled water straight away.'),
    },
    {
      id: 'anchor-desk-questions',
      title: t('Questions'),
      text: t('The desk fits our monitor arms and cable trays.'),
      more: t('Ask before you order if your room has a sloping wall or a floor box.'),
    },
  ];
  const agreement: Topic[] = [
    {
      id: 'anchor-terms-orders',
      title: t('Orders'),
      text: t('An order is valid once it is confirmed in writing with a number and a date.'),
      more: t('Changes to an order are confirmed the same way.'),
    },
    {
      id: 'anchor-terms-prices',
      title: t('Prices'),
      text: t('Prices stay fixed for the period of the agreement and include packaging.'),
      more: t('A new price list is shared at least sixty days before it applies.'),
    },
    {
      id: 'anchor-terms-delivery',
      title: t('Delivery and inspection'),
      text: t(
        'Goods are inspected within ten working days. Hidden defects are reported when found.',
      ),
      more: t('The delivery note names the order, the goods and the quantity.'),
    },
    {
      id: 'anchor-terms-returns',
      title: t('Returns'),
      text: t('Unused goods can be returned within thirty days in their original packaging.'),
      more: t('Goods made to order are returned only when they are defective.'),
    },
    {
      id: 'anchor-terms-payment',
      title: t('Payment'),
      text: t('Invoices are paid thirty days after the goods and the invoice have arrived.'),
      more: t('A question about one line does not delay payment of the others.'),
    },
    {
      id: 'anchor-terms-contact',
      title: t('Contact'),
      text: t('Each side names one contact person and shares any change within a week.'),
      more: t('Urgent questions go to the contact person by phone first.'),
    },
  ];

  return (
    <div className="genux-anchor-demo">
      <TweakerSettings title="Anchor">
        <label className="playground-control" htmlFor={`${id}-orientation`}>
          {t('Link layout')}
          <Select
            id={`${id}-orientation`}
            value={orientation}
            onChange={setOrientation}
            options={[
              { value: 'vertical', label: t('Vertical') },
              { value: 'horizontal', label: t('Horizontal') },
            ]}
          />
        </label>
        <label className="playground-control" htmlFor={`${id}-space`}>
          {t('Space above a section')}
          <InputNumber
            id={`${id}-space`}
            min={0}
            max={96}
            step={8}
            value={space}
            onChange={value => setSpace(value ?? 0)}
          />
        </label>
      </TweakerSettings>
      <nav className="genux-anchor-demo-links" aria-label={t('Anchor examples')}>
        <a href="#anchor-guide">{t('Beside a guide')}</a>
        <a href="#anchor-row">{t('Pinned row')}</a>
        <a href="#anchor-responsive">{t('Side list or row')}</a>
      </nav>

      <Section
        id="anchor-guide"
        eyebrow={t('01 · See where you are')}
        title={t('Beside a guide')}
        text={t(
          'Choose a section or scroll the text. The current link follows you, nested sections included.',
        )}
      >
        <ExamplePreview id="anchor-beside-guide" title={t('Beside a guide')}>
          <div className="genux-anchor-demo-stage">
            <div className="genux-anchor-demo-frame">
              <div className="genux-anchor-demo-split" data-orientation={orientation}>
                <GenUXAnchor
                  label={t('Handbook sections')}
                  items={toItems(handbook)}
                  orientation={orientation}
                  target={() => guide.current}
                  targetOffset={space}
                  history="none"
                  onChange={setReading}
                />
                <div
                  ref={guide}
                  className="genux-anchor-demo-area"
                  role="region"
                  aria-label={t('Team handbook')}
                  tabIndex={0}
                >
                  <h4>{t('Team handbook')}</h4>
                  <Topics topics={handbook} />
                </div>
              </div>
            </div>
            <p className="genux-anchor-demo-note">
              {current
                ? t('You are reading: {title}', { title: current })
                : t('You are at the beginning.')}
            </p>
          </div>
        </ExamplePreview>
      </Section>

      <Section
        id="anchor-row"
        eyebrow={t('02 · Keep sections one step away')}
        title={t('Pinned row')}
        text={t(
          'The row stops at the top edge and leaves its own height free above each section. It scrolls sideways when the links need more room.',
        )}
      >
        <ExamplePreview id="anchor-pinned-row" title={t('Pinned row')}>
          <div className="genux-anchor-demo-frame">
            <div
              ref={product}
              className="genux-anchor-demo-area"
              data-anchor-demo-bar
              role="region"
              aria-label={t('Standing desk')}
              tabIndex={0}
            >
              <div className="genux-anchor-demo-product">
                <div>
                  <h4>{t('Standing desk')}</h4>
                  <span role="status">
                    <GenUXBadge
                      kind="label"
                      tone={ordered ? 'success' : 'neutral'}
                      label={ordered ? t('In your order') : t('In stock')}
                    />
                  </span>
                </div>
                <GenUXButton
                  fill={ordered ? 'outline' : 'solid'}
                  text={ordered ? t('Remove from order') : t('Add to order')}
                  onClick={() => setOrdered(value => !value)}
                />
              </div>
              <GenUXAnchor
                affix
                label={t('Desk sections')}
                items={toItems(desk)}
                orientation="horizontal"
                target={() => product.current}
                history="none"
              />
              <Topics topics={desk} />
            </div>
          </div>
        </ExamplePreview>
      </Section>

      <Section
        id="anchor-responsive"
        eyebrow={t('03 · One list, two shapes')}
        title={t('Side list or row')}
        text={t(
          'With enough room the links stay beside the text. On a phone the same links become a pinned row, and the current section is kept.',
        )}
      >
        <ExamplePreview id="anchor-side-or-row" title={t('Side list or row')}>
          <div className="genux-anchor-demo-frame">
            <div
              ref={terms}
              className="genux-anchor-demo-area"
              data-anchor-demo-bar={roomy ? undefined : true}
              role="region"
              aria-label={t('Supplier terms')}
              tabIndex={0}
            >
              <h4>{t('Supplier terms')}</h4>
              <div className="genux-anchor-demo-terms" data-roomy={roomy}>
                <GenUXAnchor
                  affix
                  label={t('Supplier terms sections')}
                  items={toItems(agreement)}
                  orientation={roomy ? 'vertical' : 'horizontal'}
                  target={() => terms.current}
                  offsetTop={roomy ? 24 : 0}
                  history="none"
                />
                <div>
                  <Topics topics={agreement} />
                </div>
              </div>
            </div>
          </div>
        </ExamplePreview>
      </Section>
    </div>
  );
}

export default function AnchorDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <AnchorExamples />
    </GenUXProvider>
  );
}
