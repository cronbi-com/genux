import { useI18n } from './useI18n';
import GenUXMegaMenu from './GenUXMegaMenu';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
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
  );
}

export default function MegaMenuDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="mega-menu-basic" title={t('Categories, a panel and a link')}>
        <BasicExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
