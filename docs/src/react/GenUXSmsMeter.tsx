import GenUXButton from './GenUXButton';
import GenUXTypography from './GenUXTypography';
import { measureSms } from '../data/sms-segments';
import { useI18n } from './useI18n';

export type GenUXSmsMeterProps = {
  /** The final text, with sample data in place of its variables. */
  text: string;
  canEdit?: boolean;
  /** Asks the host to replace the characters that force Unicode. */
  onSimplify?: () => void;
};

/** Character count, message parts and encoding of an SMS text. */
export default function GenUXSmsMeter({ text, canEdit = false, onSimplify }: GenUXSmsMeterProps) {
  const { t } = useI18n();
  const sms = measureSms(text);
  return (
    <div className="genux-sms-meter">
      <div role="status">
        <GenUXTypography.Text>
          {t('{units} characters · {segments} SMS · {encoding}', {
            units: sms.units,
            segments: sms.segments,
            encoding: sms.encoding,
          })}
        </GenUXTypography.Text>{' '}
        <GenUXTypography.Text type="secondary">
          {t('{remaining} left in this part', { remaining: sms.remaining })}
        </GenUXTypography.Text>
      </div>
      {sms.encoding === 'Unicode' && (
        <div className="genux-sms-meter-advice">
          <p>{t('Some characters need Unicode, so one SMS holds 70 characters instead of 160.')}</p>
          {canEdit && onSimplify && (
            <GenUXButton
              size="sm"
              fill="outline"
              text={t('Simplify the characters')}
              onClick={() => onSimplify()}
            />
          )}
        </div>
      )}
    </div>
  );
}
