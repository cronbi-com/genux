import { DocumentationList, type TemplateProps } from '../content';
import { accountSwitcherComponent } from '../../data/catalog-account-switcher';
export const title = accountSwitcherComponent.title;
export const description = accountSwitcherComponent.summary;
export default function AccountSwitcher({ part }: TemplateProps) {
  if (part === 'introduction')
    return (
      <>
        <h1 data-i18n={title}>{title}</h1>
        <p className="lead" data-i18n={description}>
          {description}
        </p>
      </>
    );
  return (
    <DocumentationList
      items={part === 'usage' ? accountSwitcherComponent.whenToUse : accountSwitcherComponent[part]}
    />
  );
}
