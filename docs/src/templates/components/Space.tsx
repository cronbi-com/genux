// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Space';
export const description =
  'An even gap between a few finished parts, or no gap at all when buttons and fields read as one control.';

export default function Space({ part }: TemplateProps) {
  if (part === 'introduction')
    return (
      <>
        <h1 data-i18n={title}>{title}</h1>
        <p className="lead" data-i18n={description}>
          {description}
        </p>
      </>
    );
  if (part === 'usage')
    return (
      <DocumentationList
        items={[
          'Use Space for a short set of finished parts in one line: buttons, labels, facts or links. Each part keeps its own size.',
          'Use Compact when the parts read as one control: a main action with a second one, steps up and down, or a field with its button or unit.',
          'Use Flex when a part has to grow or the container must be a list or a form, and Grid for page columns that change with the screen size.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'Space adds no meaning of its own, and separators are hidden from screen readers. Do not put information only in a separator.',
          'Compact is one group with the name from label. Each button and field inside keeps its own name and its own Tab stop.',
          'An addon is only text. Give it an id and name that id in aria-describedby of the field, so the unit or domain is read with it.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'gap and rowGap use the same names as Flex and Grid, from genuxGap() in GenUXFlex.',
          'When a set continues on a new line, a separator can end one line or start the next. Leave it out where the parts wrap often.',
          'Every part of Compact is a direct child; a Fragment counts as one part. GenUX buttons, icon buttons, fields and addons are the supported parts.',
          'Joined parts take their height from the component size: 48, 56 or 64 px. An addon always matches the field beside it.',
          'Hover, press and keyboard focus stay with the single button or field. Solid buttons show one pixel of the page between them.',
          'Uses the installed Ant Design 6.6.6 Space; no package was added.',
        ]}
      />
    );
  return null;
}
