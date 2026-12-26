import { useMemo } from 'react';
import { App, type AppProps } from 'antd';
import { GenUXFeedbackScope } from './GenUXFeedback';
export const useGenUXApp = App.useApp;
export type GenUXAppProps = AppProps;
type MessageConfig = NonNullable<AppProps['message']>;

const withBottomList = (names?: { list?: string }) => ({
  ...names,
  list: ['genux-app-message', names?.list].filter(Boolean).join(' '),
});

/**
 * Messages open at the bottom center, so they never cover the control that opened them.
 * An explicit `top` keeps the native top placement.
 */
function bottomMessage(config?: MessageConfig): MessageConfig {
  if (config?.top !== undefined) return config;
  const names = config?.classNames;
  return {
    ...config,
    classNames:
      typeof names === 'function' ? info => withBottomList(names(info)) : withBottomList(names),
  };
}

export default function GenUXApp(props: GenUXAppProps) {
  const { children, message, ...rest } = props;
  const placedMessage = useMemo(() => bottomMessage(message), [message]);
  return (
    <App {...rest} message={placedMessage}>
      <GenUXFeedbackScope>{children}</GenUXFeedbackScope>
    </App>
  );
}
