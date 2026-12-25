import { Progress, type ProgressProps } from 'antd';
export type GenUXProgressProps = ProgressProps & { label: string };
export default function GenUXProgress(props: GenUXProgressProps) {
  const { label, ...rest } = props;
  return <Progress aria-label={label} {...rest} />;
}
