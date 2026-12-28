import type { ComponentDoc } from './catalog';
export const trustBadgeComponent: ComponentDoc = {
  slug: 'trust-badge',
  title: 'Trust badge',
  summary: 'Mark a protected purchase and explain what the protection covers.',
  antdComponent: 'Composition: Tag and Popover',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/popover/',
  whenToUse: [
    'Show a protection the buyer can rely on, next to the action it covers.',
    'Add a description when the promise has conditions.',
  ],
  examples: [
    {
      id: 'explained',
      title: 'Badge with an explanation',
      description: 'Open the badge to read the terms; Escape returns to it.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTrustBadge from '../src/react/GenUXTrustBadge';
import GenUXIcon from '../src/react/GenUXIcon';
import '../src/styles/genux-trust-badge.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXTrustBadge
        label={t('Protected payment')}
        logo={<GenUXIcon name="lock-simple" />}
        description={t('The payment reaches the seller after you confirm the delivery.')}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'image',
      title: 'On an image',
      description: 'An opaque face keeps the text readable on a dark photo.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTrustBadge from '../src/react/GenUXTrustBadge';
import GenUXIcon from '../src/react/GenUXIcon';
import '../src/styles/genux-trust-badge.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-trust-badge-photo">
        <GenUXTrustBadge
          surface="image"
          label={t('Protected payment')}
          logo={<GenUXIcon name="lock-simple" />}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description: 'Visible name of the protection.',
    },
    {
      property: 'logo',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Decorative mark supplied by the host.',
    },
    {
      property: 'description',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Turns the badge into a button that opens this explanation.',
    },
    {
      property: 'surface',
      type: "'default' | 'image'",
      defaultValue: 'default',
      description: 'Use image on top of a photo.',
    },
  ],
  accessibility: [
    'The badge is a button only when it opens something.',
    'Escape closes the explanation and returns the focus to the badge.',
  ],
  notes: ['The host owns the promise and its legal text.'],
};
