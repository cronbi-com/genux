import type { ComponentDoc } from './catalog';
export const megaMenuComponent: ComponentDoc = {
  slug: 'mega-menu',
  title: 'Mega menu',
  summary: 'Open every category in one wide panel.',
  antdComponent: 'Composition: Popover and Menu',
  category: 'Navigation',
  sourceUrl: 'https://ant.design/components/menu/',
  whenToUse: [
    'Use it in the header of a large catalog on a wide screen.',
    'Use the drill menu on a phone; this menu is not drawn there.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Categories, a panel and a link',
      description:
        'It opens on hover and on a press; the panel stays while the pointer crosses to it.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXMegaMenu from '../src/react/GenUXMegaMenu';
import '../src/styles/genux-badge.css';
import '../src/styles/genux-menu.css';
import '../src/styles/genux-status.css';
import '../src/styles/genux-mega-menu.css';

export default function Example() {
  const { t } = useI18n();
  const links = (names: string[]) => (
    <ul>
      {names.map(name => (
        <li key={name}>
          <a href="#mega-menu">{name}</a>
        </li>
      ))}
    </ul>
  );
  return (
    <GenUXProvider appearance="docs">
      <GenUXMegaMenu
        items={[
          { key: 'all', label: t('All categories') },
          {
            key: 'services',
            label: t('Services'),
            panel: links([t('Order tracking'), t('Returns')]),
          },
          { key: 'offers', label: t('Offers'), href: '#mega-menu' },
        ]}
        categories={[
          {
            id: 'home',
            label: t('Home and garden'),
            href: '#mega-menu',
            panel: links([t('Bottles'), t('Pans'), t('Garden')]),
          },
          {
            id: 'office',
            label: t('Office supplies'),
            href: '#mega-menu',
            panel: links([t('Paper'), t('Pens')]),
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
      property: 'items',
      type: '{ key; label; href?; panel? }[]',
      defaultValue: 'Required',
      description: 'The bar. An item with neither an address nor a panel opens the categories.',
    },
    {
      property: 'categories',
      type: '{ id; label; href?; panel }[]',
      defaultValue: '[]',
      description: 'The list on the left and the panel of each entry.',
    },
    {
      property: 'openKey',
      type: 'string | null',
      defaultValue: 'undefined',
      description: 'The open item. Leave it out to let the component keep it.',
    },
    {
      property: 'onOpenChange',
      type: '(key: string | null) => void',
      defaultValue: 'undefined',
      description: 'Reports opening and closing.',
    },
  ],
  accessibility: [
    'Tab walks from the button into its panel. Escape closes it and returns to the button.',
  ],
  notes: ['Put real links in the panels, so every page can open in a new tab.'],
};
