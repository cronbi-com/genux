import PolarPlot, { type Series } from './PolarPlot';
export type GenUXPieProps = Series & { donut?: boolean };
export default function GenUXPie(props: GenUXPieProps) {
  return <PolarPlot {...props} kind="pie" />;
}
