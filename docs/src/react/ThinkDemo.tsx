import { useId, useState, type ReactNode } from 'react';
import { Select } from 'antd';
import ExamplePreview from './ExamplePreview';
import GenUXButton from './GenUXButton';
import type { GenUXIconName } from './GenUXIcon';
import GenUXProvider from './GenUXProvider';
import GenUXSpace from './GenUXSpace';
import GenUXThink from './GenUXThink';
import { TweakerSettings } from './GenUXTweaker';
import GenUXXProvider from './GenUXXProvider';
import { useI18n } from './useI18n';

function Section({
  id,
  eyebrow,
  title,
  text,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="genux-think-demo-section" aria-labelledby={`${id}-title`}>
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

function ThinkExamples() {
  const { t } = useI18n();
  const id = useId();
  const [icon, setIcon] = useState<GenUXIconName>('brain');
  const [step, setStep] = useState(1);
  const [open, setOpen] = useState(true);
  const steps = [
    t('Read the list of open orders.'),
    t('Compared each delivery date with today.'),
    t('Sorted the late orders by customer.'),
  ];
  const working = step < steps.length;

  return (
    <GenUXXProvider>
      <div className="genux-think-demo" data-demo="think">
        <TweakerSettings title="Think">
          <label className="playground-control" htmlFor={`${id}-icon`}>
            {t('Icon')}
            <Select
              id={`${id}-icon`}
              value={icon}
              onChange={setIcon}
              options={[
                { value: 'brain', label: t('Brain') },
                { value: 'lightbulb', label: t('Light bulb') },
                { value: 'sparkle', label: t('Sparkle') },
              ]}
            />
          </label>
        </TweakerSettings>
        <nav className="genux-think-demo-navigation" aria-label={t('Think examples')}>
          <a href="#think-finished-section">{t('Finished steps')}</a>
          <a href="#think-working-section">{t('Work in progress')}</a>
        </nav>

        <Section
          id="think-finished-section"
          eyebrow={t('01 · The answer comes first')}
          title={t('Finished steps')}
          text={t(
            'The steps stay closed above the answer. Whoever wants to check them opens the line.',
          )}
        >
          <ExamplePreview id="think-finished" title={t('Finished steps')}>
            <div className="genux-think-demo-stage">
              <GenUXThink title={t('Checked the orders in three steps')} icon={icon}>
                <ul>
                  {steps.map(text => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </GenUXThink>
              <p>{t('Two orders are late today: 2048 and 2051. Both belong to Birch Studio.')}</p>
              <p className="genux-think-demo-muted">{t('Sample text. No model runs here.')}</p>
            </div>
          </ExamplePreview>
        </Section>

        <Section
          id="think-working-section"
          eyebrow={t('02 · Show that work goes on')}
          title={t('Work in progress')}
          text={t(
            'While loading is on, the icon turns and the title says what happens. When the work ends, the title changes and the steps can close.',
          )}
        >
          <ExamplePreview id="think-working" title={t('Work in progress')}>
            <div className="genux-think-demo-stage">
              <GenUXThink
                title={working ? t('Checking the orders') : t('Checked the orders in three steps')}
                icon={icon}
                loading={working}
                expanded={open}
                onExpandedChange={setOpen}
              >
                <ul>
                  {steps.slice(0, step).map(text => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </GenUXThink>
              <p role="status">
                {working
                  ? t('Step {step} of {total}', { step, total: steps.length })
                  : t('All steps are finished.')}
              </p>
              <GenUXSpace>
                <GenUXButton
                  text={working ? t('Next step') : t('Start again')}
                  onClick={() => {
                    setStep(working ? step + 1 : 1);
                    setOpen(step + 1 < steps.length || !working);
                  }}
                />
              </GenUXSpace>
              <p className="genux-think-demo-muted">
                {t('You move the steps yourself. No model runs here.')}
              </p>
            </div>
          </ExamplePreview>
        </Section>
      </div>
    </GenUXXProvider>
  );
}

export default function ThinkDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <ThinkExamples />
    </GenUXProvider>
  );
}
