import type { ComponentDoc } from './catalog';
export const imageComponent: ComponentDoc = {
  slug: 'image',
  title: 'Image',
  summary: 'Open a larger image, inspect details and browse a collection without leaving the page.',
  antdComponent: 'Composition: GenUXMediaFrame and GenUXModal',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/image/',
  whenToUse: [
    'Offer a larger view when a thumbnail cannot show enough detail.',
    'Group related views in a gallery. Keep the same frame size while each image loads.',
  ],
  examples: [
    {
      id: 'preview',
      title: 'Image preview',
      description: 'Zoom in or rotate the image in 90° steps. Rotation resets the zoom.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import { GenUXFeedbackScope } from '../src/react/GenUXFeedback';
import GenUXImage from '../src/react/GenUXImage';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-media.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-image.css';

export default function Example({
  ratio = 'landscape',
  fit = 'cover',
  viewer = 'enabled',
}: {
  ratio?: 'landscape' | 'square' | 'portrait';
  fit?: 'cover' | 'contain';
  viewer?: 'enabled' | 'disabled';
} = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXFeedbackScope>
        <div className="genux-image-example genux-image-example-single">
          <GenUXImage
            fit={fit}
            ratio={ratio}
            preview={viewer === 'enabled'}
            src="/selection/coast.svg"
            alt={t('Sailboat near a sandy beach')}
            caption={t('Coast')}
          />
          <span className="genux-image-caption">
            {t(
              viewer === 'enabled'
                ? 'Open the image to inspect the details.'
                : 'Preview is turned off.',
            )}
          </span>
        </div>
      </GenUXFeedbackScope>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'gallery',
      title: 'Image gallery',
      description: 'Open any thumbnail and move between related illustrations.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import { GenUXFeedbackScope } from '../src/react/GenUXFeedback';
import GenUXImage from '../src/react/GenUXImage';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-media.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-image.css';

export default function Example({
  ratio = 'landscape',
  fit = 'cover',
}: { ratio?: 'landscape' | 'square' | 'portrait'; fit?: 'cover' | 'contain' } = {}) {
  const { t } = useI18n();
  const images = [
    {
      id: 'coast',
      src: '/selection/coast.svg',
      alt: t('Sailboat near a sandy beach'),
      caption: t('Coast'),
    },
    {
      id: 'forest',
      src: '/selection/forest.svg',
      alt: t('Forest illustration'),
      caption: t('Forest'),
    },
    {
      id: 'city',
      src: '/selection/city.svg',
      alt: t('City illustration'),
      caption: t('City'),
    },
  ];

  return (
    <GenUXProvider appearance="docs">
      <GenUXFeedbackScope>
        <div className="genux-image-example">
          <GenUXImage.Gallery
            label={t('Landscape collection')}
            items={images.map((image) => ({ ...image, fit, ratio }))}
          />
          <span className="genux-image-caption">
            {t(
              'Choose a scene, then use the arrow keys or the gallery buttons to change the image.',
            )}
          </span>
        </div>
      </GenUXFeedbackScope>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'fallback',
      title: 'Unavailable image and recovery',
      description: 'An empty source keeps its space until an image becomes available.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import { GenUXFeedbackScope } from '../src/react/GenUXFeedback';
import GenUXButton from '../src/react/GenUXButton';
import GenUXImage from '../src/react/GenUXImage';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-media.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-image.css';

export default function Example() {
  const { t } = useI18n();
  const [available, setAvailable] = useState(false);

  return (
    <GenUXProvider appearance="docs">
      <GenUXFeedbackScope>
        <div className="genux-image-example genux-image-example-single">
          <GenUXImage
            src={available ? '/selection/forest.svg' : undefined}
            fit="contain"
            alt={t('Forest illustration')}
            preview={false}
          />
          <GenUXButton
            size="sm"
            fill="outline"
            text={available ? t('Remove source') : t('Load sample image')}
            onClick={() => setAvailable(!available)}
          />
        </div>
      </GenUXFeedbackScope>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'src',
      type: 'string',
      defaultValue: 'undefined',
      description: 'The image URL. An empty source shows the reserved fallback.',
    },
    {
      property: 'alt',
      type: 'string',
      defaultValue: 'Required',
      description: 'Text alternative for the image.',
    },
    {
      property: 'caption',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Visible text below the image.',
    },
    {
      property: 'fit',
      type: "'cover' | 'contain'",
      defaultValue: 'cover',
      description: 'Choose whether to fill the frame or show the entire image.',
    },
    {
      property: 'ratio',
      type: "'landscape' | 'square' | 'portrait'",
      defaultValue: 'landscape',
      description: 'Reserves space before loading.',
    },
    {
      property: 'preview',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Allows a loaded, named image to open in the viewer.',
    },
    {
      property: 'getPreviewContainer',
      type: '(trigger: HTMLButtonElement) => HTMLElement',
      defaultValue: 'undefined',
      description: 'Optional dialog host outside a scaled thumbnail container.',
    },
    {
      property: 'Gallery.items',
      type: 'readonly GenUXGalleryItem[]',
      defaultValue: 'Required',
      description: 'Each image has a unique id, an alternative text and its own source.',
    },
    {
      property: 'Gallery.label',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Accessible collection name and dialog title.',
    },
  ],
  accessibility: [
    'Describe each image in its alt text. Leave alt empty for a decorative image.',
    'Use the arrow keys to move between images and Escape to return to the opening thumbnail.',
  ],
  notes: [
    'The gallery uses the shared GenUX modal. A failed thumbnail retains the Media frame retry action.',
  ],
};
