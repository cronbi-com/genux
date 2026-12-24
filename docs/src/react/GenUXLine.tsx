import ChartTrend from './ChartTrend';
import type { ChartProps, ChartSeries, TrendOptions } from './ChartData';

export type GenUXLineSeries = ChartSeries;
export type GenUXLineProps = TrendOptions & ChartProps;

export default function GenUXLine(props: GenUXLineProps) {
  return <ChartTrend {...props} variant="line" />;
}
