import { useId } from 'react';
import { Prompts } from '@ant-design/x';
import GenUXButton from './GenUXButton';
import GenUXIcon, { type GenUXIconName } from './GenUXIcon';

export type GenUXPrompt = Readonly<{
  key: string;
  /** The question itself; also the name of the button. */
  label: string;
  /** One short line under the question. */
  description?: string;
  icon?: GenUXIconName;
  disabled?: boolean;
}>;
export type GenUXPromptGroup = Readonly<{
  key: string;
  /** Visible name of the group. */
  label: string;
  items: readonly GenUXPrompt[];
}>;
export type GenUXPromptsProps = {
  /** Name of the whole set. */
  label: string;
  /** Shows the name above the set; it is always read by assistive technology. */
  showLabel?: boolean;
  items: readonly (GenUXPrompt | GenUXPromptGroup)[];
  /** Runs once for each press of an enabled question. */
  onSelect?: (prompt: GenUXPrompt) => void;
  orientation?: 'horizontal' | 'vertical';
};

const isGroup = (item: GenUXPrompt | GenUXPromptGroup): item is GenUXPromptGroup => 'items' in item;

function PromptButton({
  prompt,
  onSelect,
}: {
  prompt: GenUXPrompt;
  onSelect: GenUXPromptsProps['onSelect'];
}) {
  const { label, description, icon, disabled } = prompt;
  if (!description)
    return (
      <GenUXButton
        text={label}
        icon={icon}
        fill="outline"
        disabled={disabled}
        onClick={() => onSelect?.(prompt)}
      />
    );
  return (
    <button
      type="button"
      className="genux-prompt-card"
      disabled={disabled}
      onClick={() => onSelect?.(prompt)}
    >
      {icon && <GenUXIcon name={icon} />}
      <span>
        <span className="genux-prompt-card-label">{label}</span>{' '}
        <span className="genux-prompt-card-description">{description}</span>
      </span>
    </button>
  );
}

function PromptGroup({
  group,
  onSelect,
}: {
  group: GenUXPromptGroup;
  onSelect: GenUXPromptsProps['onSelect'];
}) {
  const id = useId();
  return (
    <div className="genux-prompt-group" role="group" aria-labelledby={id}>
      <p id={id}>{group.label}</p>
      <PromptList items={group.items} onSelect={onSelect} orientation="vertical" />
    </div>
  );
}

function PromptList({
  items,
  onSelect,
  orientation,
}: Pick<GenUXPromptsProps, 'items' | 'onSelect' | 'orientation'>) {
  const layout = items.some(isGroup)
    ? 'groups'
    : items.some(item => !isGroup(item) && item.description)
      ? 'cards'
      : 'inline';
  return (
    <Prompts
      className="genux-prompt-list"
      data-layout={layout}
      wrap
      vertical={orientation === 'vertical'}
      // Native items are plain div elements that react to a pointer only. Each one gets a real
      // button in its icon slot, the one slot that is not a heading or a paragraph.
      items={items.map(item => ({
        key: item.key,
        icon: isGroup(item) ? (
          <PromptGroup group={item} onSelect={onSelect} />
        ) : (
          <PromptButton prompt={item} onSelect={onSelect} />
        ),
      }))}
    />
  );
}

/** Native Ant Design X Prompts: ready questions a person can start with. */
export default function GenUXPrompts({
  label,
  showLabel = false,
  items,
  onSelect,
  orientation = 'horizontal',
}: GenUXPromptsProps) {
  const id = useId();
  return (
    <div
      className="genux-prompt-set"
      role="group"
      aria-label={showLabel ? undefined : label}
      aria-labelledby={showLabel ? id : undefined}
    >
      {showLabel && (
        <p id={id} className="genux-prompt-set-label">
          {label}
        </p>
      )}
      <PromptList items={items} onSelect={onSelect} orientation={orientation} />
    </div>
  );
}
