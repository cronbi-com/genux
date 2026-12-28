import { DocumentationList, type TemplateProps } from '../content';
import { socialLoginComponent } from '../../data/catalog-social-login';
export const title = socialLoginComponent.title;
export const description = socialLoginComponent.summary;
export default function SocialLogin({ part }: TemplateProps) {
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
      items={part === 'usage' ? socialLoginComponent.whenToUse : socialLoginComponent[part]}
    />
  );
}
