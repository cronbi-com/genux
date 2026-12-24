import DistributionPlot, { type DistributionProps } from './DistributionPlot';
export type GenUXViolinProps = DistributionProps;
export default function GenUXViolin(props: GenUXViolinProps) {
  return <DistributionPlot {...props} kind="violin" />;
}
