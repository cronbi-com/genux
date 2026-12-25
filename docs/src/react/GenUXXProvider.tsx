import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { ConfigProviderProps } from 'antd';
import antdEn from 'antd/locale/en_US.js';
import antdTr from 'antd/locale/tr_TR.js';
import { XProvider, type XProviderProps } from '@ant-design/x';
import xEnglish from '@ant-design/x/locale/en_US.js';
import { useI18n } from './useI18n';

/** Ant Design X components that carry built-in words. */
export type GenUXXTextName =
  | 'Conversations'
  | 'Sender'
  | 'Actions'
  | 'Bubble'
  | 'Mermaid'
  | 'Folder';
type Locale = NonNullable<XProviderProps['locale']>;
type XText = { [Name in GenUXXTextName]: NonNullable<Locale[Name]> };
export type GenUXXMessages = { readonly [Name in GenUXXTextName]?: Partial<XText[Name]> };

/** Shared defaults for each X component (`bubble`, `sender`, `prompts`, …) plus own words. */
export type GenUXXProviderProps = Omit<XProviderProps, keyof ConfigProviderProps> & {
  /** Replaces single built-in words; the rest keep the page language. */
  messages?: GenUXXMessages;
  children?: ReactNode;
};

const xEn = xEnglish as unknown as Partial<XText>;
const GenUXXTextContext = createContext(xEn as XText);
const textNames = Object.keys(xEn).filter(name => name !== 'locale') as GenUXXTextName[];

/** Native XProvider inside GenUXProvider: the theme is inherited, the words follow the language. */
export default function GenUXXProvider({ messages, children, ...config }: GenUXXProviderProps) {
  const { locale, t } = useI18n();
  // Ant Design X ships English and Chinese only, so its English words go through the catalog.
  const words = Object.fromEntries(
    textNames.map(name => [
      name,
      {
        ...Object.fromEntries(Object.entries(xEn[name] ?? {}).map(([key, word]) => [key, t(word)])),
        ...messages?.[name],
      },
    ]),
  );
  // The key follows the words, so an inline `messages` object does not renew every consumer.
  const key = JSON.stringify(words);
  const text = useMemo(() => JSON.parse(key) as XText, [key]);
  const mergedLocale = useMemo(
    () => ({ ...text, ...(locale === 'tr' ? antdTr : antdEn) }) as Locale,
    [text, locale],
  );
  return (
    <GenUXXTextContext.Provider value={text}>
      <XProvider {...config} locale={mergedLocale}>
        {children}
      </XProvider>
    </GenUXXTextContext.Provider>
  );
}

/** Built-in words of one X component, for a GenUX control that stands in for a native one. */
export function useGenUXXText<Name extends GenUXXTextName>(name: Name): XText[Name] {
  return useContext(GenUXXTextContext)[name];
}
