import { CodeHighlighter, type CodeHighlighterProps } from '@ant-design/x';
import { useState } from 'react';
import GenUXActions from './GenUXActions';
import { useI18n } from './useI18n';
export type GenUXCodeHighlighterProps = CodeHighlighterProps;
export default function GenUXCodeHighlighter(props: GenUXCodeHighlighterProps) {
  const { t } = useI18n();
  const [status, setStatus] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(props.children);
      setStatus(t('Code copied'));
    } catch {
      setStatus(t('Copy unavailable. Select the code manually.'));
    }
  }
  return (
    <div className="genux-code-sample">
      <CodeHighlighter {...props} />
      <GenUXActions items={[{ key: 'copy', label: t('Copy code') }]} onAction={() => void copy()} />
      <span role="status">{status}</span>
    </div>
  );
}
