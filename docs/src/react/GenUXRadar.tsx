import PolarPlot, { type Series } from './PolarPlot';
export type GenUXRadarProps = Series;
export default function GenUXRadar(props: GenUXRadarProps) {
  return <PolarPlot {...props} kind="radar" />;
}
