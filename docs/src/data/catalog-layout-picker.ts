import type { ComponentDoc } from './catalog';
export const layoutPickerComponent: ComponentDoc = {
  slug: 'layout-picker',
  title: 'Layout picker',
  summary: 'Choose a ready layout from small drawings.',
  antdComponent: 'Composition: Radio and Button',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/radio/',
  whenToUse: [
    'Let people start from a tested arrangement of boxes.',
    'Say it before a layout rearranges content that already exists.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Choose, then apply',
      description: 'A choice changes nothing until the button is pressed.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXLayoutPicker from '../src/react/GenUXLayoutPicker';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-selection-variants.css';
import '../src/styles/genux-layout-picker.css';

export default function Example() {
  const { t } = useI18n();
  const [layout, setLayout] = useState('even');
  return (
    <GenUXProvider appearance="docs">
      <GenUXLayoutPicker
        value={layout}
        onApply={setLayout}
        replacesContent
        presets={[
          {
            id: 'even',
            label: t('Four equal boxes'),
            slots: [
              [2, 1],
              [2, 1],
              [2, 1],
              [2, 1],
            ],
          },
          {
            id: 'lead',
            label: t('One large box'),
            slots: [
              [4, 2],
              [2, 1],
              [2, 1],
            ],
          },
          {
            id: 'side',
            label: t('Large box and side list'),
            slots: [
              [3, 3],
              [1, 1],
              [1, 1],
              [1, 1],
            ],
          },
        ]}
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'presets',
      type: '{ id: string; label: string; slots: [colSpan, rowSpan][] }[]',
      defaultValue: 'Required',
      description: 'The layouts, each as a list of box sizes in reading order.',
    },
    {
      property: 'value',
      type: 'string',
      defaultValue: 'undefined',
      description: 'The layout in use.',
    },
    {
      property: 'columns',
      type: 'number',
      defaultValue: '4',
      description: 'Columns that the box sizes refer to.',
    },
    {
      property: 'onApply',
      type: '(id: string) => void',
      defaultValue: 'Required',
      description: 'Runs only from the apply button.',
    },
    {
      property: 'replacesContent',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Warns that applying rearranges existing boxes.',
    },
  ],
  accessibility: ['The drawings are decorative; every layout has a written name.'],
  notes: ['The drawing is made with a CSS grid, so no image file is needed.'],
};
