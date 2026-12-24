import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState, useRef } from 'react';
import GenUXProvider from './GenUXProvider';
import { GenUXFeedbackScope } from './GenUXFeedback';
import GenUXButton from './GenUXButton';
import GenUXImage from './GenUXImage';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function ImageDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [ratio, setRatio] = useState<'landscape' | 'square' | 'portrait'>('landscape');
  const [fit, setFit] = useState<'cover' | 'contain'>('cover');
  const [viewer, setViewer] = useState<'enabled' | 'disabled'>('enabled');
  const [available, setAvailable] = useState(false);
  // Place the modal outside the scaled device. An expanded native dialog owns its top layer.
  const host = useRef<HTMLDivElement>(null);
  const container = (trigger: HTMLButtonElement) =>
    trigger.closest<HTMLElement>('dialog:modal') ?? host.current ?? trigger.ownerDocument.body;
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
    { id: 'city', src: '/selection/city.svg', alt: t('City illustration'), caption: t('City') },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <GenUXFeedbackScope>
        <div className="genux-feedback-portal" ref={host} />
        <ExampleSettings title="Image">
          <ExampleChoice
            label="Frame ratio"
            value={ratio}
            onChange={setRatio}
            options={[
              ['landscape', 'Landscape'],
              ['square', 'Square'],
              ['portrait', 'Portrait'],
            ]}
          />
          <ExampleChoice
            label="Image fit"
            value={fit}
            onChange={setFit}
            options={[
              ['cover', 'Fill frame'],
              ['contain', 'Fit entire image'],
            ]}
          />
          <ExampleChoice
            label="Single image preview"
            value={viewer}
            onChange={setViewer}
            options={[
              ['enabled', 'Enabled'],
              ['disabled', 'Disabled'],
            ]}
          />
        </ExampleSettings>
        <ExamplePreview id="image-preview" title={t('Image preview')}>
          <div className="genux-image-example genux-image-example-single">
            <GenUXImage
              getPreviewContainer={container}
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
        </ExamplePreview>
        <ExamplePreview id="image-gallery" title={t('Image gallery')}>
          <div className="genux-image-example">
            <GenUXImage.Gallery
              getPreviewContainer={container}
              label={t('Landscape collection')}
              items={images.map(image => ({ ...image, fit, ratio }))}
            />
            <span className="genux-image-caption">
              {t(
                'Choose a scene, then use the arrow keys or the gallery buttons to change the image.',
              )}
            </span>
          </div>
        </ExamplePreview>
        <ExamplePreview id="image-fallback" title={t('Unavailable image and recovery')}>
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
        </ExamplePreview>
      </GenUXFeedbackScope>
    </GenUXProvider>
  );
}
