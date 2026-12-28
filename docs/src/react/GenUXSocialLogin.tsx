import type { ReactElement } from 'react';
import GenUXButton from './GenUXButton';
import { useI18n } from './useI18n';

export type GenUXSocialProvider = 'google' | 'facebook' | 'linkedin' | 'apple' | 'email';
export type GenUXSocialLoginProps = {
  /** The order of this list is the order of the buttons. */
  providers: readonly GenUXSocialProvider[];
  mode?: 'full' | 'icons';
  /** The provider whose sign-in is running. Every other button waits. */
  pending?: string;
  /** The host starts the sign-in; no request leaves this component. */
  onSelect: (provider: GenUXSocialProvider) => void;
};

const mark = (viewBox: string, children: ReactElement) => (
  <svg viewBox={viewBox} width="20" height="20" aria-hidden="true" focusable="false">
    {children}
  </svg>
);
// Provider marks keep their published shape and color; each belongs to its owner.
const marks: Record<GenUXSocialProvider, ReactElement> = {
  google: mark(
    '0 0 48 48',
    <>
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </>,
  ),
  facebook: mark(
    '0 0 24 24',
    <>
      <circle cx="12" cy="12" r="12" fill="#0866FF" />
      <path
        fill="#fff"
        d="M16.67 15.54l.53-3.47h-3.33V9.82c0-.95.47-1.87 1.96-1.87h1.51V5s-1.37-.24-2.69-.24c-2.74 0-4.53 1.66-4.53 4.67v2.64H7.08v3.47h3.04v8.39a12.1 12.1 0 0 0 3.75 0v-8.39h2.8z"
      />
    </>,
  ),
  linkedin: mark(
    '0 0 24 24',
    <>
      <rect width="24" height="24" rx="2" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M7.12 20.45H3.56V9h3.56v11.45zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28z"
      />
    </>,
  ),
  apple: mark(
    '0 0 24 24',
    <path
      fill="currentColor"
      d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
    />,
  ),
  email: mark(
    '0 0 24 24',
    <path
      d="M3 5.5h18v13H3zM3 6l9 7 9-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />,
  ),
};

/** Sign-in choices. A running sign-in locks the whole set, so a second click goes nowhere. */
export default function GenUXSocialLogin({
  providers,
  mode = 'full',
  pending,
  onSelect,
}: GenUXSocialLoginProps) {
  const { t } = useI18n();
  const names: Record<GenUXSocialProvider, string> = {
    google: t('Continue with Google'),
    facebook: t('Continue with Facebook'),
    linkedin: t('Continue with LinkedIn'),
    apple: t('Continue with Apple'),
    email: t('Continue with email'),
  };
  return (
    <div
      className="genux-social-login"
      role="group"
      aria-label={t('Sign-in options')}
      data-mode={mode}
    >
      {providers.map(provider => {
        const shared = {
          fill: 'outline',
          glyph: marks[provider],
          state: pending === provider ? 'loading' : 'default',
          disabled: !!pending,
          onClick: () => onSelect(provider),
        };
        return mode === 'icons' ? (
          <GenUXButton key={provider} {...shared} iconOnly aria-label={names[provider]} />
        ) : (
          <GenUXButton key={provider} {...shared} width="full" text={names[provider]} />
        );
      })}
    </div>
  );
}
