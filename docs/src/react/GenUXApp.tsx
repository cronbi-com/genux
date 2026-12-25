import { App, type AppProps } from 'antd';
import { GenUXFeedbackScope } from './GenUXFeedback';
export const useGenUXApp = App.useApp;
export type GenUXAppProps = AppProps;
export default function GenUXApp(props: GenUXAppProps) {
  const { children, ...rest } = props;
  return (
    <App {...rest}>
      <GenUXFeedbackScope>{children}</GenUXFeedbackScope>
    </App>
  );
}
