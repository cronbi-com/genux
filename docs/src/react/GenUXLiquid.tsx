import PolarPlot, { type Measure } from './PolarPlot';
export type GenUXLiquidProps = Measure;
export default function GenUXLiquid(props: GenUXLiquidProps) {
  return <PolarPlot {...props} kind="liquid" />;
}
