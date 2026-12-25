import { ColorPicker, ConfigProvider } from 'antd';
import { useId, useRef, useState } from 'react';
import { useI18n } from './useI18n';

export type GenUXColorPreset = {
  label: string;
  /** Hex values, each with a readable name in the same order. */
  colors: readonly string[];
  names?: readonly string[];
};

export type GenUXColorPickerProps = {
  id?: string;
  /** Visible label of the colour field. */
  label: string;
  /** Controlled colour as an uppercase hex string, or null when nothing is chosen. */
  value: string | null;
  onChange: (value: string | null) => void;
  presets?: readonly GenUXColorPreset[];
  /** Offer a clear action for an optional colour. */
  allowClear?: boolean;
  help?: string;
  disabled?: boolean;
};

const HEX = /^#[0-9a-fA-F]{6}$/;
const normalize = (hex: string) => hex.trim().toUpperCase();

/**
 * Native Ant Design ColorPicker with a typed hex field beside it. The visual panel is a
 * convenience: the hex value is the contract, it can be read and entered as text, and the chosen
 * colour is always announced by name or value rather than by the swatch alone.
 */
export default function GenUXColorPicker({
  id: suppliedId,
  label,
  value,
  onChange,
  presets,
  allowClear = false,
  help,
  disabled,
}: GenUXColorPickerProps) {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  const { t } = useI18n();
  const { componentDisabled } = ConfigProvider.useConfig();
  const blocked = disabled ?? componentDisabled ?? false;
  const wrapper = useRef<HTMLDivElement>(null);
  // The typed draft is separate, so an incomplete hex never clears the committed colour.
  const [draft, setDraft] = useState<string>();
  const hex = value && HEX.test(value) ? normalize(value) : null;
  const typed = draft ?? hex ?? '';

  const named = presets
    ?.flatMap(preset =>
      preset.colors.map((color, index) => [color, preset.names?.[index]] as const),
    )
    .find(([color]) => normalize(color) === hex)?.[1];

  return (
    <div className="genux-color-picker" ref={wrapper}>
      <span id={`${id}-label`}>{label}</span>
      <div className="genux-color-picker-row">
        <ColorPicker
          value={hex}
          onChange={(_, css) => {
            setDraft(undefined);
            onChange(normalize(css));
          }}
          onClear={() => {
            setDraft(undefined);
            onChange(null);
          }}
          disabled={blocked}
          allowClear={allowClear}
          format="hex"
          disabledAlpha
          disabledFormat
          presets={presets?.map(preset => ({ label: preset.label, colors: [...preset.colors] }))}
          aria-labelledby={`${id}-label`}
          aria-describedby={`${id}-value`}
          classNames={{ popup: { root: 'genux-color-picker-popup' } }}
          getPopupContainer={() => wrapper.current ?? document.body}
        />
        <label className="genux-color-picker-hex" htmlFor={`${id}-hex`}>
          <span>{t('Hex value')}</span>
          <input
            id={`${id}-hex`}
            type="text"
            inputMode="text"
            autoComplete="off"
            spellCheck={false}
            maxLength={7}
            disabled={blocked}
            value={typed}
            aria-invalid={typed !== '' && !HEX.test(typed) ? true : undefined}
            onChange={event => {
              const next = event.target.value;
              setDraft(next);
              // Only a complete hex commits; a partial value stays in the field.
              if (HEX.test(next)) onChange(normalize(next));
              else if (next === '' && allowClear) onChange(null);
            }}
            onBlur={() => setDraft(undefined)}
          />
        </label>
      </div>
      {help && <p id={`${id}-help`}>{help}</p>}
      <p id={`${id}-value`} role="status" aria-live="polite" aria-atomic="true">
        {blocked
          ? t('Changing the colour is unavailable. The current value stays readable.')
          : hex
            ? named
              ? t('Chosen colour: {name} ({hex})', { name: named, hex })
              : t('Chosen colour: {hex}', { hex })
            : t('No colour chosen. Enter a hex value such as #2F6FEB, or open the picker.')}
      </p>
    </div>
  );
}
