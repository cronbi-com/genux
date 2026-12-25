import { Attachments, type AttachmentsProps } from '@ant-design/x';
import { useState } from 'react';
import GenUXButton from './GenUXButton';
import GenUXFileCard from './GenUXFileCard';
import { useI18n } from './useI18n';

export type GenUXAttachmentsProps = AttachmentsProps & { 'aria-label'?: string };

export default function GenUXAttachments({
  items,
  children,
  onChange,
  onRemove,
  disabled,
  ...props
}: GenUXAttachmentsProps) {
  const { t } = useI18n();
  const [local, setLocal] = useState<NonNullable<AttachmentsProps['items']>>([]);
  const files = items ?? local;
  const update: NonNullable<AttachmentsProps['onChange']> = info => {
    if (items === undefined) setLocal(info.fileList);
    onChange?.(info);
  };
  async function remove(file: (typeof files)[number]) {
    if ((await onRemove?.(file)) === false) return;
    update({
      file: { ...file, status: 'removed' },
      fileList: files.filter(f => f.uid !== file.uid),
    });
  }
  // X renders only its uploader when a custom trigger is supplied.
  return (
    <>
      <Attachments
        aria-label={t('Choose files')}
        beforeUpload={() => false}
        overflow="wrap"
        {...props}
        disabled={disabled}
        onRemove={onRemove}
        onChange={update}
        items={files}
      >
        {children}
      </Attachments>
      {children &&
        files.map(file => (
          <div className="genux-attachment-row" key={file.uid}>
            <GenUXFileCard name={file.name} byte={file.size} type={file.cardType} />
            <GenUXButton
              fill="text"
              text={t('Remove')}
              disabled={disabled}
              aria-label={t('Remove') + ' ' + file.name}
              onClick={() => void remove(file)}
            />
          </div>
        ))}
    </>
  );
}
