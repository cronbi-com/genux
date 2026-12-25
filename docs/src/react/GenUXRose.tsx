import PolarPlot, { type Series } from './PolarPlot';
export type GenUXRoseProps = Series;
export default function GenUXRose(props: GenUXRoseProps) {
  return <PolarPlot {...props} kind="rose" />;
}
