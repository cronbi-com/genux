import DistributionPlot, { type DistributionProps } from './DistributionPlot';
export type GenUXViolinProps = DistributionProps & { bandwidth?: 0.5 | 1 | 2 };
export default function GenUXViolin(props: GenUXViolinProps) {
  return <DistributionPlot {...props} kind="violin" />;
}
