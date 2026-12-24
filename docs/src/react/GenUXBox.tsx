import DistributionPlot, { type DistributionProps } from './DistributionPlot';
export type GenUXBoxProps = DistributionProps;
export default function GenUXBox(props: GenUXBoxProps) {
  return <DistributionPlot {...props} kind="box" />;
}
