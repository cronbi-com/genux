import { useState } from 'react';
import GenUXAttachments from './GenUXAttachments';
import GenUXButton from './GenUXButton';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import type { UploadFile } from 'antd';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  const [files, setFiles] = useState<UploadFile[]>([]);
  return (
    <div className="genux-reply-example">
      <GenUXAttachments
        maxCount={alt ? 3 : 1}
        multiple={alt}
        items={alt ? files : files.slice(-1)}
        onChange={({ fileList }) => setFiles(fileList)}
      >
        <GenUXButton text={t('Choose files')} />
      </GenUXAttachments>
    </div>
  );
}
export default function AttachmentsDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Attachments">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'One file'],
            ['second', 'Three files'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="attachments-primary" title={t('One file')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="attachments-alternate" title={t('Three files')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
