import { useState } from 'react';
import GenUXButton from './GenUXButton';
import GenUXRadioCards from './GenUXRadioCards';
import { useI18n } from './useI18n';

export type GenUXLayoutPreset = Readonly<{
  id: string;
  label: string;
  /** Size of each box, in reading order. */
  slots: readonly (readonly [colSpan: number, rowSpan: number])[];
}>;
export type GenUXLayoutPickerProps = {
  presets: readonly GenUXLayoutPreset[];
  /** The layout in use. */
  value?: string;
  /** Columns of the drawing grid that the spans refer to. */
  columns?: number;
  /** Runs only from the apply button. */
  onApply: (id: string) => void;
  /** Warns beside the button that applying rearranges existing content. */
  replacesContent?: boolean;
};

/** Choosing is free; only the apply button changes the page. */
export default function GenUXLayoutPicker({
  presets,
  value,
  columns = 4,
  onApply,
  replacesContent = false,
}: GenUXLayoutPickerProps) {
  const { t } = useI18n();
  const [applied, setApplied] = useState(value);
  const [choice, setChoice] = useState(value ?? null);
  // A layout applied elsewhere replaces an older local choice.
  if (applied !== value) {
    setApplied(value);
    setChoice(value ?? null);
  }
  return (
    <div className="genux-layout-picker">
      <GenUXRadioCards
        label={t('Layout')}
        layout="image-cards"
        value={choice}
        onChange={setChoice}
        options={presets.map(preset => ({
          id: preset.id,
          label: preset.label,
          description: preset.id === value ? t('In use') : undefined,
          media: (
            <span
              className="genux-layout-drawing"
              style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
            >
              {preset.slots.map(([colSpan, rowSpan], index) => (
                <span
                  key={index}
                  style={{
                    gridColumn: `span ${Math.min(columns, Math.max(1, colSpan))}`,
                    gridRow: `span ${Math.max(1, rowSpan)}`,
                  }}
                />
              ))}
            </span>
          ),
        }))}
      />
      <div className="genux-layout-apply">
        <GenUXButton
          text={t('Apply layout')}
          disabled={!choice || choice === value}
          onClick={() => choice && onApply(choice)}
        />
        {replacesContent && <p>{t('Applying a layout rearranges the boxes you have now.')}</p>}
      </div>
    </div>
  );
}
