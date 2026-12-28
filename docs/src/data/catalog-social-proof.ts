import type { ComponentDoc } from './catalog';
export const socialProofComponent: ComponentDoc = {
  slug: 'social-proof',
  title: 'Social proof',
  summary: 'Take turns between short facts about the interest in a product.',
  antdComponent: 'Composition: Tag',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/tag/',
  whenToUse: [
    'Show two or three measured facts in the space of one badge.',
    'Leave it out when there is nothing true to say.',
  ],
  examples: [
    {
      id: 'rotating',
      title: 'Rotating facts',
      description: 'Hover or focus the badge to hold the current message.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSocialProof from '../src/react/GenUXSocialProof';
import '../src/styles/genux-social-proof.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXSocialProof
        messages={[
          { id: 'carts', icon: 'users', text: t('12 buyers have this in their cart') },
          { id: 'views', icon: 'user', text: t('340 views today') },
          { id: 'orders', icon: 'check', text: t('48 orders this week') },
        ]}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'single',
      title: 'One fact',
      description: 'A single message never moves and sets no timer.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSocialProof from '../src/react/GenUXSocialProof';
import '../src/styles/genux-social-proof.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXSocialProof
        messages={[{ id: 'orders', icon: 'check', text: t('48 orders this week') }]}
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'messages',
      type: 'GenUXSocialProofMessage[]',
      defaultValue: 'Required',
      description: 'ID, text and optional icon of each fact, supplied by the host.',
    },
    {
      property: 'interval',
      type: 'number',
      defaultValue: '4000',
      description: 'Milliseconds each message stays; at least 2000.',
    },
  ],
  accessibility: [
    'Changes are not announced. Focus, hover, a hidden tab and reduced motion all stop them.',
  ],
  notes: ['Only pass numbers your service measured.'],
};
