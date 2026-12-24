import { useId, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { InputNumber, Switch } from 'antd';
import ExamplePreview from './ExamplePreview';
import GenUXAffix from './GenUXAffix';
import GenUXBadge from './GenUXBadge';
import GenUXButton from './GenUXButton';
import GenUXInput from './GenUXInput';
import GenUXProvider from './GenUXProvider';
import { TweakerSettings } from './GenUXTweaker';
import { useI18n } from './useI18n';

type Decision = 'review' | 'changes' | 'approved';
const decisions = {
  review: { label: 'In review', tone: 'info' },
  changes: { label: 'Changes requested', tone: 'warning' },
  approved: { label: 'Brief approved', tone: 'success' },
} as const;

const project = {
  name: 'Spring catalog',
  client: 'Aster Workshop',
  contact: 'Deniz Kaya',
  address: 'Harbor Street 14, İzmir',
  notes: '',
};
type ProjectField = keyof typeof project;
const projectFields = Object.keys(project) as ProjectField[];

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
    <section id={id} className="genux-affix-demo-section" aria-labelledby={`${id}-title`}>
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

function AffixExamples() {
  const { locale, t } = useI18n();
  const id = useId();
  const brief = useRef<HTMLDivElement>(null);
  const details = useRef<HTMLDivElement>(null);
  const order = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [surface, setSurface] = useState(true);
  const [pinned, setPinned] = useState(false);
  const [decision, setDecision] = useState<Decision>('review');
  const [saved, setSaved] = useState(project);
  const [draft, setDraft] = useState(project);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const changes = projectFields.filter(name => draft[name] !== saved[name]).length;

  const topics = [
    [t('Goal'), t('Make it faster to find a product and ask for a quote.')],
    [
      t('Audience'),
      t('Customers who reorder, and new visitors who compare two or three products.'),
    ],
    [
      t('Scope'),
      t(
        'Home, product list, product detail and the quote form. The customer portal stays as it is.',
      ),
    ],
    [t('Timeline'), t('Design in March, build in April, content review in the first week of May.')],
    [
      t('Budget'),
      t('The approved amount covers design and build. Photography is planned separately.'),
    ],
    [
      t('Open questions'),
      t('Who signs off the final product texts, and which languages launch first?'),
    ],
  ];
  const fieldLabels: Record<ProjectField, string> = {
    name: t('Project name'),
    client: t('Client'),
    contact: t('Contact person'),
    address: t('Delivery address'),
    notes: t('Internal note'),
  };
  const lines = [
    { name: t('Oak desk'), count: 4, price: 420 },
    { name: t('Task chair'), count: 8, price: 185 },
    { name: t('Meeting table'), count: 1, price: 960 },
    { name: t('Desk lamp'), count: 8, price: 45 },
    { name: t('Filing cabinet'), count: 2, price: 210 },
    { name: t('Whiteboard'), count: 2, price: 130 },
    { name: t('Coat stand'), count: 1, price: 75 },
    { name: t('Floor mat'), count: 4, price: 60 },
  ];
  const money = (value: number) =>
    new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD' }).format(value);
  const goods = lines.reduce((sum, line) => sum + line.count * line.price, 0);
  const delivery = 120;

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(changes ? t('Changes saved in this example.') : t('There is nothing to save.'));
    setSaved(draft);
  }
  return (
    <div className="genux-affix-demo">
      <TweakerSettings title="Affix">
        <label className="playground-control" htmlFor={`${id}-offset`}>
          {t('Distance to the top edge')}
          <InputNumber
            id={`${id}-offset`}
            min={0}
            max={48}
            step={8}
            value={offset}
            onChange={value => setOffset(value ?? 0)}
          />
        </label>
        <label className="control-row">
          <Switch
            checked={surface}
            onChange={setSurface}
            aria-label={t('Paint a surface while pinned')}
          />
          {t('Paint a surface while pinned')}
        </label>
      </TweakerSettings>
      <nav className="genux-affix-demo-links" aria-label={t('Affix examples')}>
        <a href="#affix-review">{t('Review toolbar')}</a>
        <a href="#affix-save">{t('Save bar')}</a>
        <a href="#affix-summary">{t('Order summary')}</a>
      </nav>

      <Section
        id="affix-review"
        eyebrow={t('01 · Keep the decision in reach')}
        title={t('Review toolbar')}
        text={t(
          'Scroll the brief. The toolbar stops at the top edge and keeps its place in the text.',
        )}
      >
        <ExamplePreview id="affix-review-toolbar" title={t('Review toolbar')}>
          <div className="genux-affix-demo-stage">
            <div className="genux-affix-demo-frame">
              <div
                ref={brief}
                className="genux-affix-demo-area"
                data-affix-demo-bar="top"
                style={{ '--affix-demo-offset': `${offset}px` } as CSSProperties}
                role="region"
                aria-label={t('Website refresh brief')}
                tabIndex={0}
              >
                <h4>{t('Website refresh brief')}</h4>
                <p>
                  {t(
                    'Read the brief, then approve it or ask for changes. You can change your mind.',
                  )}
                </p>
                <GenUXAffix
                  target={() => brief.current}
                  offsetTop={offset}
                  surface={surface}
                  onChange={setPinned}
                >
                  <div className="genux-affix-demo-bar" role="group" aria-label={t('Brief review')}>
                    <span role="status">
                      <GenUXBadge
                        kind="label"
                        tone={decisions[decision].tone}
                        label={t(decisions[decision].label)}
                      />
                    </span>
                    <span className="genux-affix-demo-actions">
                      <GenUXButton
                        text={t('Request changes')}
                        fill="text"
                        onClick={() => setDecision('changes')}
                      />
                      <GenUXButton text={t('Approve')} onClick={() => setDecision('approved')} />
                    </span>
                  </div>
                </GenUXAffix>
                <dl>
                  {topics.map(([term, text]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <p className="genux-affix-demo-note" data-affix-demo-state={pinned}>
              {pinned
                ? t('The toolbar is pinned to the top edge.')
                : t('The toolbar is in its place in the text.')}
            </p>
          </div>
        </ExamplePreview>
      </Section>

      <Section
        id="affix-save"
        eyebrow={t('02 · Save from any field')}
        title={t('Save bar')}
        text={t(
          'The bar waits at the bottom edge and rests below the last field. A focused field always scrolls clear of it.',
        )}
      >
        <ExamplePreview id="affix-save-bar" title={t('Save bar')}>
          <div className="genux-affix-demo-frame">
            <div
              ref={details}
              className="genux-affix-demo-area"
              data-affix-demo-bar="bottom"
              role="region"
              aria-label={t('Project details')}
              tabIndex={0}
            >
              <h4>{t('Project details')}</h4>
              <form className="genux-affix-demo-form" onSubmit={save}>
                {projectFields.map(name => {
                  const field = {
                    id: `${id}-${name}`,
                    value: draft[name],
                    onChange: (event: { target: { value: string } }) => {
                      const { value } = event.target;
                      setDraft(current => ({ ...current, [name]: value }));
                      setMessage('');
                    },
                  };
                  return (
                    <div
                      key={name}
                      className="genux-affix-demo-field"
                      // Browsers reveal only the caret line of a tall field; show all of it.
                      onFocus={event => event.currentTarget.scrollIntoView?.({ block: 'nearest' })}
                    >
                      <label htmlFor={field.id}>{fieldLabels[name]}</label>
                      {name === 'notes' ? (
                        <GenUXInput.TextArea {...field} rows={3} />
                      ) : (
                        <GenUXInput {...field} autoComplete="off" />
                      )}
                    </div>
                  );
                })}
                <GenUXAffix target={() => details.current} offsetBottom={0}>
                  <div className="genux-affix-demo-bar">
                    <span role="status">
                      {message ||
                        (changes === 0
                          ? t('No changes yet')
                          : changes === 1
                            ? t('1 field changed')
                            : t('{count} fields changed', { count: changes }))}
                    </span>
                    <span className="genux-affix-demo-actions">
                      <GenUXButton
                        text={t('Undo changes')}
                        fill="text"
                        htmlType="button"
                        onClick={() => {
                          setDraft(saved);
                          setMessage('');
                        }}
                      />
                      <GenUXButton text={t('Save')} htmlType="submit" />
                    </span>
                  </div>
                </GenUXAffix>
              </form>
            </div>
          </div>
        </ExamplePreview>
      </Section>

      <Section
        id="affix-summary"
        eyebrow={t('03 · Follow a long list')}
        title={t('Order summary')}
        text={t(
          'The summary stays beside the list while there is room. In a narrow space it follows the last line.',
        )}
      >
        <ExamplePreview id="affix-order-summary" title={t('Order summary')}>
          <div className="genux-affix-demo-frame">
            <div
              ref={order}
              className="genux-affix-demo-area"
              role="region"
              aria-label={t('Office order')}
              tabIndex={0}
            >
              <h4>{t('Office order')}</h4>
              <div className="genux-affix-demo-order">
                <ul>
                  {lines.map(line => (
                    <li key={line.name}>
                      <span>
                        <span>{line.name}</span>
                        <span>
                          {t('{count} × {price}', {
                            count: line.count,
                            price: money(line.price),
                          })}
                        </span>
                      </span>
                      <span className="genux-affix-demo-amount">
                        {money(line.count * line.price)}
                      </span>
                    </li>
                  ))}
                </ul>
                <GenUXAffix target={() => order.current} offsetTop={16} surface={false}>
                  <div className="genux-affix-demo-summary">
                    <dl>
                      <div>
                        <dt>{t('Goods')}</dt>
                        <dd className="genux-affix-demo-amount">{money(goods)}</dd>
                      </div>
                      <div>
                        <dt>{t('Delivery')}</dt>
                        <dd className="genux-affix-demo-amount">{money(delivery)}</dd>
                      </div>
                      <div>
                        <dt>{t('Total')}</dt>
                        <dd className="genux-affix-demo-amount">{money(goods + delivery)}</dd>
                      </div>
                    </dl>
                    <GenUXButton
                      width="full"
                      fill={sent ? 'outline' : 'solid'}
                      text={sent ? t('Edit the order') : t('Send for approval')}
                      onClick={() => setSent(value => !value)}
                    />
                    <p role="status">{sent ? t('Waiting for approval') : t('Not sent yet')}</p>
                  </div>
                </GenUXAffix>
              </div>
            </div>
          </div>
        </ExamplePreview>
      </Section>
    </div>
  );
}

export default function AffixDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <AffixExamples />
    </GenUXProvider>
  );
}
