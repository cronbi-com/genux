import { Popover, type PopoverProps } from 'antd';
export type GenUXPopoverProps = PopoverProps;
export default function GenUXPopover(props: GenUXPopoverProps) {
  return <Popover trigger="click" {...props} />;
}
