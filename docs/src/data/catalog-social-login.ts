import type { ComponentDoc } from './catalog';
export const socialLoginComponent: ComponentDoc = {
  slug: 'social-login',
  title: 'Social login',
  summary: 'Offer sign-in with an account people already have.',
  antdComponent: 'Composition: Button',
  category: 'Actions',
  sourceUrl: 'https://ant.design/components/button/',
  whenToUse: [
    'List the providers your service supports, the most used first.',
    'Use icons only where the names are clear from the page.',
  ],
  examples: [
    {
      id: 'full',
      title: 'Named buttons',
      description: 'Choose a provider to see the running state; the others wait.',
      code: `import { useState, useEffect } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSocialLogin from '../src/react/GenUXSocialLogin';
import '../src/styles/genux-social-login.css';

export default function Example() {
  const [pending, setPending] = useState<string>();
  useEffect(() => {
    if (!pending) return;
    const handle = setTimeout(() => setPending(undefined), 2000);
    return () => clearTimeout(handle);
  }, [pending]);
  return (
    <GenUXProvider appearance="docs">
      <GenUXSocialLogin
        providers={['google', 'apple', 'facebook', 'linkedin', 'email']}
        pending={pending}
        onSelect={setPending}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'icons',
      title: 'Icons only',
      description: 'Every icon button keeps its full accessible name.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSocialLogin from '../src/react/GenUXSocialLogin';
import '../src/styles/genux-social-login.css';

export default function Example() {
  const { t } = useI18n();
  const [choice, setChoice] = useState('');
  return (
    <GenUXProvider appearance="docs">
      <div>
        <GenUXSocialLogin
          mode="icons"
          providers={['google', 'apple', 'linkedin']}
          onSelect={setChoice}
        />
        <p role="status">{choice ? t('Selected: {name}', { name: choice }) : ''}</p>
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'providers',
      type: "('google' | 'facebook' | 'linkedin' | 'apple' | 'email')[]",
      defaultValue: 'Required',
      description: 'Providers in the order they appear.',
    },
    {
      property: 'mode',
      type: "'full' | 'icons'",
      defaultValue: 'full',
      description: 'Named buttons or icon buttons.',
    },
    {
      property: 'pending',
      type: 'string',
      defaultValue: 'undefined',
      description: 'The provider whose sign-in is running; locks the whole set.',
    },
    {
      property: 'onSelect',
      type: '(provider) => void',
      defaultValue: 'Required',
      description: 'Runs the sign-in in the host.',
    },
  ],
  accessibility: ['Icon buttons read the full sentence, such as Continue with Google.'],
  notes: [
    'Provider names and marks belong to their owners. Check the current brand rules of each provider before release.',
  ],
};
