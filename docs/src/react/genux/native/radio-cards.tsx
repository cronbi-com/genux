import GenUXRadioCards from '../../GenUXRadioCards';
import type { NativeAdapterProps } from '../../../genux/native-contract';
import { readRadioCards } from '../../../genux/native/radio-cards';

/** The payload is revalidated here; the shared component owns the presentation. */
export default function GenUXRadioCardsNative({ data, disabled, onChange }: NativeAdapterProps) {
  const cards = readRadioCards(data);
  return (
    <GenUXRadioCards
      label={cards.label}
      layout={cards.layout}
      options={cards.options}
      value={cards.value}
      disabled={disabled || cards.disabled === true}
      onChange={onChange}
    />
  );
}
