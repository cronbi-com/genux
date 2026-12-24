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
      description: 'Zoom in to inspect the scene and reset to the fitted view.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXImage from '../src/react/GenUXImage';
import '../src/styles/genux-media.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-image.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXImage src="/selection/coast.svg" alt="Sailboat near a sandy beach" caption="Coast" />
  </GenUXProvider>;
}`,
    },
    {
      id: 'gallery',
      title: 'Image gallery',
      description: 'Open any thumbnail and move between related illustrations.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXImage from '../src/react/GenUXImage';
import '../src/styles/genux-media.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-image.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXImage.Gallery label="Landscape collection" items={[
      { id: 'coast', src: '/selection/coast.svg', alt: 'Sailboat near a sandy beach' },
      { id: 'city', src: '/selection/city.svg', alt: 'City skyline' }
    ]} />
  </GenUXProvider>;
}`,
    },
    {
      id: 'fallback',
      title: 'Unavailable image and recovery',
      description: 'An empty source keeps its space until an image becomes available.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXImage from '../src/react/GenUXImage';
import '../src/styles/genux-media.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-image.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXImage alt="Forest illustration" preview={false} fit="contain" />
  </GenUXProvider>;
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
