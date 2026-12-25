import type { ComponentDoc } from './catalog';
export const dividerComponent: ComponentDoc = {
  slug: 'divider',
  title: 'Divider',
  summary:
    'Separate sections with a plain rail, name a boundary with text, or part inline items with a vertical rail.',
  antdComponent: 'Divider',
  category: 'Layout',
  sourceUrl: 'https://ant.design/components/divider/',
  whenToUse: [
    'To part two groups of content that belong to the same page but answer different questions.',
    'To name a boundary, such as the point where waiting items begin, with short text on the rail.',
    'Prefer spacing and headings first. A rail is a last resort when space alone is not enough.',
  ],
  examples: [
    {
      id: 'sections',
      title: 'Separate two sections',
      description:
        'A plain rail is decorative: it leaves the accessibility tree so a screen reader is not interrupted by an empty boundary. The surrounding space comes from the shared scale.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXDivider from '../src/react/GenUXDivider';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-divider.css';

export default function Example({
  variant = 'solid',
  size = 'md',
}: { variant?: 'solid' | 'dashed' | 'dotted'; size?: 'sm' | 'md' | 'lg' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-divider-example">
        <p>{t('Delivery address and contact details for this order.')}</p>
        <GenUXDivider variant={variant} size={size} />
        <p>{t('Payment method and invoice preferences for this order.')}</p>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'labelled',
      title: 'Name the boundary',
      description:
        'Text turns the rail into a named separator that stays announced. Place the text at the start, in the centre or at the end; the text never replaces a heading.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXDivider from '../src/react/GenUXDivider';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-divider.css';

export default function Example({
  placement = 'center',
}: { placement?: 'start' | 'center' | 'end' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-divider-example">
        <p>{t('Items already prepared for pickup.')}</p>
        <GenUXDivider text={t('Waiting items')} textPlacement={placement} />
        <p>{t('Items the collection point is still preparing.')}</p>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'inline',
      title: 'Separate inline actions',
      description:
        'A vertical rail parts links or actions on one line. It carries no text, stretches to the row height and keeps each link at its own 48 px target.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXDivider from '../src/react/GenUXDivider';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-divider.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-divider-example">
        <div className="genux-divider-row">
          <a href="#usage">{t('Overview')}</a>
          <GenUXDivider orientation="vertical" />
          <a href="#examples">{t('Examples')}</a>
          <GenUXDivider orientation="vertical" />
          <a href="#api">{t('API')}</a>
        </div>
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXDivider wraps installed native Ant Design Divider and adds one decision: a rail with text is a named separator, and a rail without text leaves the accessibility tree.',
  api: [
    {
      property: 'text / textPlacement',
      type: "ReactNode / 'start' | 'center' | 'end'",
      defaultValue: "undefined / 'center'",
      description:
        'Short text on a horizontal rail, and where it sits. Supplying text keeps the separator announced; a vertical rail ignores both.',
    },
    {
      property: 'orientation',
      type: "'horizontal' | 'vertical'",
      defaultValue: "'horizontal'",
      description:
        'A horizontal rail parts blocks; a vertical rail parts inline items and stretches to the row height.',
    },
    {
      property: 'variant',
      type: "'solid' | 'dashed' | 'dotted'",
      defaultValue: "'solid'",
      description:
        'Visible rail style only. A dashed or dotted rail never carries meaning of its own.',
    },
    {
      property: 'size',
      type: "'sm' | 'md' | 'lg'",
      defaultValue: "'md'",
      description:
        'Surrounding space from the shared scale, mapped to the native small, middle and large spacing.',
    },
  ],
  nativeApi: [
    {
      property: 'orientation / titlePlacement',
      type: "Orientation / 'start' | 'center' | 'end'",
      defaultValue: "'horizontal' / 'center'",
      description:
        'Native direction and text placement. GenUX passes the placement only for a horizontal rail.',
    },
    {
      property: 'variant / size',
      type: "'solid' | 'dashed' | 'dotted' / SizeType",
      defaultValue: "'solid' / 'middle'",
      description:
        'Native rail style and spacing. The GenUX sm/md/lg profile maps onto the native size names.',
    },
    {
      property: 'children',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description:
        'Native inner text. Native Divider always renders role="separator", so GenUX only decides whether that separator stays in the accessibility tree.',
    },
  ],
  accessibility: [
    'A rail with text is a separator with a name. A plain rail is hidden from assistive technology, so a decorative line is never announced as an empty boundary.',
    'A rail is never the only signal: the sections it parts keep their own headings, spacing and meaning.',
    'Rail colour comes from the shared boundary token in both themes, and the rail is visible in forced-colours mode.',
    'Inline links beside a vertical rail keep their own 48 px targets; the rail itself is not interactive and takes no focus.',
  ],
  notes: [
    'Only this documentation route loads the Divider stylesheet. The decorative shell uses display: contents, so hiding it changes no layout.',
    'The vertical rail stretches to its row instead of using a fixed height, so it still parts items when a label wraps.',
    'Examples use local text. No new GenUX decision, Storybook approval or token is introduced.',
  ],
};
