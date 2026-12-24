import ChartTrend from './ChartTrend';
import type { ChartProps, ChartSeries } from './ChartData';

export type GenUXAreaSeries = ChartSeries;
export type GenUXAreaProps = ChartProps;

export default function GenUXArea(props: GenUXAreaProps) {
  return <ChartTrend {...props} variant="area" />;
}
