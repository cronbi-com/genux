import PolarPlot, { type Measure } from './PolarPlot';
export type GenUXGaugeProps = Measure;
export default function GenUXGauge(props: GenUXGaugeProps) {
  return <PolarPlot {...props} kind="gauge" />;
}
