import PolarPlot, { type Series } from './PolarPlot';
export type GenUXRadialBarProps = Series;
export default function GenUXRadialBar(props: GenUXRadialBarProps) {
  return <PolarPlot {...props} kind="radial-bar" />;
}
