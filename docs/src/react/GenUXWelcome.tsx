import type { ReactElement, ReactNode } from 'react';
import { Welcome } from '@ant-design/x';
import GenUXIcon, { type GenUXIconName } from './GenUXIcon';

export type GenUXWelcomeProps = {
  /** Shown as a level 4 heading. */
  title: string;
  description?: ReactNode;
  /** A GenUX icon name, or a finished element such as GenUXAvatar. Decorative beside the title. */
  icon?: GenUXIconName | ReactElement;
  /** One or two GenUX actions at the end of the title line. */
  extra?: ReactNode;
  /** `filled` sits on a quiet surface; `borderless` opens an empty conversation. */
  variant?: 'filled' | 'borderless';
};

/** Native Ant Design X Welcome: the first lines of a conversation. */
export default function GenUXWelcome({
  title,
  description,
  icon,
  extra,
  variant = 'filled',
}: GenUXWelcomeProps) {
  return (
    <Welcome
      className="genux-welcome"
      variant={variant}
      icon={typeof icon === 'string' ? <GenUXIcon name={icon} /> : icon}
      title={title}
      description={description}
      extra={extra}
    />
  );
}
