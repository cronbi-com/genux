import { useState, useEffect } from 'react';
import GenUXSocialLogin from './GenUXSocialLogin';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function FullExample() {
  const [pending, setPending] = useState<string>();
  useEffect(() => {
    if (!pending) return;
    const handle = setTimeout(() => setPending(undefined), 2000);
    return () => clearTimeout(handle);
  }, [pending]);
  return (
    <GenUXSocialLogin
      providers={['google', 'apple', 'facebook', 'linkedin', 'email']}
      pending={pending}
      onSelect={setPending}
    />
  );
}

function IconsExample() {
  const { t } = useI18n();
  const [choice, setChoice] = useState('');
  return (
    <div>
      <GenUXSocialLogin
        mode="icons"
        providers={['google', 'apple', 'linkedin']}
        onSelect={setChoice}
      />
      <p role="status">{choice ? t('Selected: {name}', { name: choice }) : ''}</p>
    </div>
  );
}

export default function SocialLoginDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="social-login-full" title={t('Named buttons')}>
        <FullExample />
      </ExamplePreview>
      <ExamplePreview id="social-login-icons" title={t('Icons only')}>
        <IconsExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
