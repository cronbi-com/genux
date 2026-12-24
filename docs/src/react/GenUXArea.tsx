import ChartTrend from './ChartTrend';
import type { ChartProps, ChartSeries, TrendOptions } from './ChartData';

export type GenUXAreaSeries = ChartSeries;
export type GenUXAreaProps = TrendOptions & ChartProps;

export default function GenUXArea(props: GenUXAreaProps) {
  return <ChartTrend {...props} variant="area" />;
}
