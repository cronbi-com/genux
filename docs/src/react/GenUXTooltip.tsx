import { Tooltip, type TooltipProps } from 'antd';
export type GenUXTooltipProps = TooltipProps;
export default function GenUXTooltip(props: GenUXTooltipProps) {
  return <Tooltip trigger={['hover', 'focus']} {...props} />;
}
