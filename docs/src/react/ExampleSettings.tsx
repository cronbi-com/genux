import { useReducedMotion } from './useReducedMotion';
import { Select } from 'antd';
import { useId, type ReactNode } from 'react';
import { useGenUXAppearance } from './GenUXAppearance';
import { TweakerSettings } from './GenUXTweaker';
import { usePreviewContext } from './PreviewContext';
import { useI18n } from './useI18n';

// One registration per article. A standalone device only renders its own example.
export function ExampleSettings({ title, children }: { title: string; children: ReactNode }) {
  const appearance = useGenUXAppearance();
  const preview = usePreviewContext();
  if (appearance !== 'docs' || preview) return null;
  return <TweakerSettings title={title}>{children}</TweakerSettings>;
}

export function ExampleChoice<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly (readonly [T, string])[];
  onChange: (value: T) => void;
}) {
  const reduced = useReducedMotion();
  const id = useId();
  const { t } = useI18n();
  return (
    <div className="genux-tweaker-option">
      <label htmlFor={id}>{t(label)}</label>
      <Select<T>
        transitionName={reduced ? '' : undefined}
        id={id}
        value={value}
        options={options.map(([key, text]) => ({ value: key, label: t(text) }))}
        onChange={onChange}
      />
    </div>
  );
}
